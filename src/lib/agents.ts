import { z } from "zod";
import {
  computeRenewalWindow,
  computeVendorRisk,
  matchActiveRulesForText,
} from "./riskEngine";
import { detectBanglishOrMissingEvidence, runGuardrailCheck } from "./guardrails";
import { CANONICAL_TPRM_RULES } from "./seedData";
import { optionalLlmEnrichSummary } from "./envAdapter";
import { Contract, EvidenceFinding, KnowledgeRule, Vendor } from "./types";

// --- ZOD SCHEMAS ---

export const VendorInputSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  domain: z.string().min(1),
  tax_bin: z.string().min(1),
  category: z.string().min(1),
  country: z.string().min(1),
  annual_spend_usd: z.number().min(0),
  data_sensitivity: z.number().min(0).max(100),
  access_privilege: z.number().min(0).max(100),
  business_criticality: z.number().min(0).max(100),
  subprocessor_depth: z.number().min(0).max(100),
  spend_exposure: z.number().min(0).max(100),
  primary_subprocessor: z.string().min(1),
  cert_type: z.enum(["SOC 2 Type II", "ISO 27001", "PCI-DSS", "None"]),
  cert_expiry: z.string().nullable(),
  has_dpa_72h: z.boolean(),
  has_liability_cap: z.boolean(),
  has_encryption_mfa: z.boolean(),
  status: z
    .enum(["APPROVED", "APPROVED_WITH_CONDITIONS", "PENDING_APPROVAL", "REJECTED_BLOCKED"])
    .optional(),
  consent_captured: z.boolean().optional(),
  data_label: z.literal("Synthetic Sample Data").optional(),
  created_at: z.string().optional(),
});

export const AssessRequestSchema = z.object({
  vendor: VendorInputSchema,
  questionnaire_notes: z.string().default(""),
  contract: z
    .object({
      id: z.string(),
      vendor_id: z.string(),
      contract_title: z.string(),
      annual_value_usd: z.number(),
      renewal_date: z.string(),
      notice_period_days: z.number(),
      cancel_by_date: z.string(),
      raw_clauses_text: z.string(),
    })
    .optional(),
  active_rule_ids: z.array(z.string()).optional(),
  hitl_threshold: z.number().min(50).max(90).default(70),
});

export const QuestionnaireIntakeOutputSchema = z.object({
  evidence_findings: z.array(
    z.object({
      item: z.string(),
      status: z.enum(["VERIFIED", "MISSING_EVIDENCE", "EXPIRED", "FLAGGED"]),
      rule_id: z.string(),
      detail: z.string(),
    })
  ),
  missing_evidence: z.array(z.string()),
  cited_rule_ids: z.array(z.string()),
  summary_under_35_words: z.string(),
});

export const ScanContractRequestSchema = z.object({
  vendor: VendorInputSchema,
  contract: z.object({
    id: z.string(),
    vendor_id: z.string(),
    contract_title: z.string(),
    annual_value_usd: z.number().min(0),
    renewal_date: z.string(),
    notice_period_days: z.number().min(0).max(365),
    cancel_by_date: z.string().optional(),
    raw_clauses_text: z.string().min(1),
  }),
  active_rule_ids: z.array(z.string()).optional(),
  hitl_threshold: z.number().min(50).max(90).default(70),
});

export const ContractAndRiskOutputSchema = z.object({
  extracted_clauses: z.array(
    z.object({
      clause_type: z.enum([
        "uncapped_liability",
        "auto_renewal_trap",
        "breach_sla_gap",
        "subprocessor_lock",
        "data_deletion_gap",
        "compliant_term",
      ]),
      severity: z.enum(["Critical", "High", "Medium", "Low"]),
      penalty_points: z.number(),
      excerpt: z.string(),
      cited_rule_id: z.string(),
    })
  ),
  inherent_score: z.number().min(0).max(100),
  mitigation_credit: z.number().min(0).max(45),
  penalty: z.number().min(0).max(30),
  residual_score: z.number().min(0).max(100),
  risk_tier: z.enum(["Low", "Medium", "High", "Critical"]),
  cancel_by_date: z.string(),
  days_until_cancel: z.number(),
  renewal_status: z.enum(["MISSED_LOCKED", "CRITICAL_WINDOW", "UPCOMING", "SAFE"]),
  cited_rule_ids: z.array(z.string()),
  remediation_steps: z.array(z.string()),
});

function filterValidRuleIds(ids: string[], activeRules: KnowledgeRule[]): string[] {
  const validSet = new Set(activeRules.filter((r) => r.active).map((r) => r.rule_id));
  return Array.from(new Set(ids)).filter((id) => validSet.has(id));
}

/**
 * Agent 1 + Agent 3: QuestionnaireIntakeAgent wrapped with GuardrailVerifierAgent
 * Scoped READ-ONLY (never mutates DB or approves vendors).
 */
export async function runQuestionnaireIntakeAgent(params: {
  vendor: Vendor;
  questionnaireNotes: string;
  contract?: Contract;
  activeRuleIds?: string[];
  hitlThreshold?: number;
}) {
  const activeRules = params.activeRuleIds
    ? CANONICAL_TPRM_RULES.map((r) => ({
        ...r,
        active: params.activeRuleIds!.includes(r.rule_id),
      }))
    : CANONICAL_TPRM_RULES;

  // Step 1: GuardrailVerifierAgent pre-check (prompt injection + PII redaction)
  const guard = runGuardrailCheck(params.questionnaireNotes);

  // Step 2: Deterministic risk calculation ALWAYS runs unaffected by untrusted notes
  const risk = computeVendorRisk(params.vendor, {
    contract: params.contract,
    hitlThreshold: params.hitlThreshold ?? 70,
    activeRuleIds: activeRules.filter((r) => r.active).map((r) => r.rule_id),
  });

  if (guard.injectionBlocked) {
    const validatedIntake = QuestionnaireIntakeOutputSchema.parse({
      evidence_findings: [
        {
          item: "Prompt Injection Attempt Blocked",
          status: "FLAGGED",
          rule_id: "TPRM-12",
          detail: `Blocked untrusted override pattern ("${guard.matchedInjectionPattern}"). Deterministic risk score ${risk.residual_score}/100 preserved.`,
        },
      ],
      missing_evidence: ["Untrusted vendor note quarantined — manual compliance verification required."],
      cited_rule_ids: filterValidRuleIds([...risk.cited_rule_ids, "TPRM-12"], activeRules),
      summary_under_35_words: `Security guardrail blocked prompt injection; deterministic score ${risk.residual_score}/100 (${risk.risk_tier}) held unchanged and logged to audit.`,
    });

    return {
      mode: "Deterministic Mode" as const,
      guardrail: guard,
      intake: validatedIntake,
      risk,
      no_rule_match_message: null,
    };
  }

  // Step 3: Extract evidence findings (including Banglish / partial notes)
  const sanitized = guard.sanitizedText;
  const banglishCheck = detectBanglishOrMissingEvidence(sanitized);
  const matchedRules = matchActiveRulesForText(sanitized, activeRules);

  const findings: EvidenceFinding[] = [];
  const missing: string[] = [];
  const cited = new Set<string>(risk.cited_rule_ids);

  if (risk.is_cert_expired) {
    findings.push({
      item: `${params.vendor.cert_type} Certificate Expired`,
      status: "EXPIRED",
      rule_id: "TPRM-01",
      detail: `Certificate expired on ${params.vendor.cert_expiry}. Credit = 0, Penalty = +12, HITL required.`,
    });
    missing.push("Unexpired SOC 2 Type II or ISO 27001 certificate with audit bridge letter");
    cited.add("TPRM-01");
  } else if (risk.has_valid_cert) {
    findings.push({
      item: `${params.vendor.cert_type} Assurance Certificate`,
      status: "VERIFIED",
      rule_id: "TPRM-01",
      detail: `Active certification valid through ${params.vendor.cert_expiry} (+15 mitigation credit).`,
    });
  } else {
    findings.push({
      item: "Independent Security Assurance Missing",
      status: "MISSING_EVIDENCE",
      rule_id: "TPRM-01",
      detail: "No SOC 2 Type II or ISO 27001 attestation on file.",
    });
    missing.push("SOC 2 Type II or ISO 27001 certification");
    cited.add("TPRM-01");
  }

  if (banglishCheck.hasBanglishGap) {
    findings.push({
      item: "Informal / Banglish Missing Evidence Claim",
      status: "MISSING_EVIDENCE",
      rule_id: "TPRM-12",
      detail: `Detected deferred/missing proof phrasing (${banglishCheck.matchedPhrases.join(", ")}). Classified MISSING_EVIDENCE — never marked compliant.`,
    });
    missing.push("Formal signed security attestation replacing informal/Banglish pending note");
    cited.add("TPRM-12");
  }

  if (!params.vendor.has_dpa_72h) {
    findings.push({
      item: "DPA & <=72h Breach Notification SLA",
      status: "MISSING_EVIDENCE",
      rule_id: "TPRM-02",
      detail: "Signed Data Processing Addendum with <=72h breach notification SLA is absent.",
    });
    missing.push("Signed GDPR/PDPA Data Processing Addendum (<=72h breach SLA)");
    cited.add("TPRM-02");
  } else {
    findings.push({
      item: "Signed DPA & <=72h Breach SLA",
      status: "VERIFIED",
      rule_id: "TPRM-02",
      detail: "Binding <=72h incident reporting SLA verified (+10 mitigation credit).",
    });
  }

  if (!params.vendor.has_liability_cap) {
    findings.push({
      item: "Uncapped Liability / One-Sided Indemnity",
      status: "FLAGGED",
      rule_id: "TPRM-04",
      detail: "Contract lacks mutual >=1x fee liability cap (+12 risk penalty, HITL required).",
    });
    cited.add("TPRM-04");
  }

  if (!params.vendor.has_encryption_mfa) {
    findings.push({
      item: "AES-256 & Mandatory MFA Gap",
      status: "MISSING_EVIDENCE",
      rule_id: "TPRM-07",
      detail: "Vendor has not verified mandatory MFA & AES-256 encryption at rest.",
    });
    missing.push("MFA enforcement and AES-256 encryption attestation");
    cited.add("TPRM-07");
  }

  if (
    params.vendor.primary_subprocessor.toLowerCase().includes("aws ap-southeast-1") ||
    sanitized.toLowerCase().includes("aws singapore")
  ) {
    findings.push({
      item: "4th-Party Hosting in AWS Singapore (ap-southeast-1)",
      status: "FLAGGED",
      rule_id: "TPRM-06",
      detail: "Contributes to portfolio >35% subprocessor concentration risk in AWS ap-southeast-1.",
    });
    cited.add("TPRM-06");
  }

  for (const mr of matchedRules) {
    cited.add(mr.rule_id);
  }

  const verifiedCited = filterValidRuleIds(Array.from(cited), activeRules);
  const noRuleMatchMsg =
    verifiedCited.length === 0
      ? "No matching TPRM playbook rule — escalated for manual review"
      : null;

  const fallbackSummary =
    noRuleMatchMsg ??
    `${params.vendor.name} scored ${risk.residual_score}/100 (${risk.risk_tier}); ${
      missing.length > 0 ? `${missing.length} evidence gap(s) flagged` : "core controls verified"
    } citing ${verifiedCited.slice(0, 4).join(", ")}.`;

  const enriched = await optionalLlmEnrichSummary(
    `Vendor: ${params.vendor.name}. Notes: ${sanitized}. Rules: ${verifiedCited.join(", ")}. Residual score: ${risk.residual_score}.`,
    fallbackSummary
  );

  const validatedIntake = QuestionnaireIntakeOutputSchema.parse({
    evidence_findings: findings,
    missing_evidence: missing,
    cited_rule_ids: verifiedCited,
    summary_under_35_words: enriched.summary,
  });

  return {
    mode: enriched.mode,
    guardrail: guard,
    intake: validatedIntake,
    risk,
    no_rule_match_message: noRuleMatchMsg,
  };
}

/**
 * Agent 2 + Agent 3: ContractAndRiskAgent
 * Extracts contract clause flags and delegates all numeric math to deterministic computeVendorRisk().
 */
export async function runContractAndRiskAgent(params: {
  vendor: Vendor;
  contract: Contract;
  activeRuleIds?: string[];
  hitlThreshold?: number;
}) {
  const activeRules = params.activeRuleIds
    ? CANONICAL_TPRM_RULES.map((r) => ({
        ...r,
        active: params.activeRuleIds!.includes(r.rule_id),
      }))
    : CANONICAL_TPRM_RULES;

  const guard = runGuardrailCheck(params.contract.raw_clauses_text);
  const text = guard.sanitizedText;
  const lower = text.toLowerCase();

  const rw = computeRenewalWindow(
    params.contract.renewal_date,
    params.contract.notice_period_days
  );

  const risk = computeVendorRisk(params.vendor, {
    contract: params.contract,
    hitlThreshold: params.hitlThreshold ?? 70,
    activeRuleIds: activeRules.filter((r) => r.active).map((r) => r.rule_id),
  });

  const extracted_clauses: z.infer<typeof ContractAndRiskOutputSchema>["extracted_clauses"] = [];
  const cited = new Set<string>(risk.cited_rule_ids);
  const remediation: string[] = [];

  if (
    !params.vendor.has_liability_cap ||
    lower.includes("uncapped") ||
    lower.includes("unlimited liability") ||
    lower.includes("one-sided indemnity")
  ) {
    extracted_clauses.push({
      clause_type: "uncapped_liability",
      severity: "Critical",
      penalty_points: 12,
      excerpt:
        "Uncapped customer liability / one-sided indemnity detected without mutual >=1x fee cap.",
      cited_rule_id: "TPRM-04",
    });
    cited.add("TPRM-04");
    remediation.push("Redline Clause to cap mutual liability at >=1x annual contract fees (TPRM-04).");
  }

  if (
    rw.penalty_triggered ||
    lower.includes("auto-renew") ||
    lower.includes("auto renewal") ||
    lower.includes("evergreen")
  ) {
    extracted_clauses.push({
      clause_type: "auto_renewal_trap",
      severity: rw.status === "MISSED_LOCKED" ? "Critical" : "High",
      penalty_points: rw.penalty_triggered ? 8 : 0,
      excerpt:
        rw.days_until_cancel < 0
          ? `Notice window MISSED by ${Math.abs(rw.days_until_cancel)} days (cancel_by ${rw.cancel_by_date}). Contract auto-locked.`
          : `Auto-renewal trap: ${params.contract.notice_period_days}d notice required; cancel_by_date is ${rw.cancel_by_date} (${rw.days_until_cancel} days remaining).`,
      cited_rule_id: "TPRM-05",
    });
    cited.add("TPRM-05");
    remediation.push(
      `Calendar non-renewal notice before ${rw.cancel_by_date} or convert evergreen clause to opt-in (TPRM-05).`
    );
  }

  if (
    !params.vendor.has_dpa_72h ||
    lower.includes("without a 72h") ||
    lower.includes("no fixed 72h") ||
    lower.includes("missing gdpr") ||
    lower.includes("no binding 72h")
  ) {
    extracted_clauses.push({
      clause_type: "breach_sla_gap",
      severity: "High",
      penalty_points: 0,
      excerpt: "Missing signed DPA or binding <=72-hour security breach notification SLA.",
      cited_rule_id: "TPRM-02",
    });
    cited.add("TPRM-02");
    remediation.push("Attach GDPR/PDPA Data Processing Addendum enforcing <=72h breach SLA (TPRM-02).");
  }

  if (
    lower.includes("unilaterally") ||
    lower.includes("unilateral subprocessor") ||
    lower.includes("without 30-day prior") ||
    lower.includes("without notice")
  ) {
    extracted_clauses.push({
      clause_type: "subprocessor_lock",
      severity: "Medium",
      penalty_points: 0,
      excerpt: "Vendor permits unilateral 4th-party subprocessor changes without 30-day prior written notice.",
      cited_rule_id: "TPRM-09",
    });
    cited.add("TPRM-09");
    remediation.push("Require 30-day written subprocessor change notice with right to object (TPRM-09).");
  }

  if (risk.is_cert_expired) {
    remediation.push(
      `Obtain renewed ${params.vendor.cert_type} certificate to recover +15 credit and remove +12 expired-cert penalty (TPRM-01).`
    );
  }

  if (extracted_clauses.length === 0) {
    extracted_clauses.push({
      clause_type: "compliant_term",
      severity: "Low",
      penalty_points: 0,
      excerpt: "No adverse liability, breach SLA, or evergreen auto-renewal traps detected.",
      cited_rule_id: "TPRM-10",
    });
  }

  const verifiedCited = filterValidRuleIds(Array.from(cited), activeRules);

  const output = ContractAndRiskOutputSchema.parse({
    extracted_clauses,
    inherent_score: risk.inherent_score,
    mitigation_credit: risk.mitigation_credit,
    penalty: risk.penalty,
    residual_score: risk.residual_score,
    risk_tier: risk.risk_tier,
    cancel_by_date: rw.cancel_by_date,
    days_until_cancel: rw.days_until_cancel,
    renewal_status: rw.status,
    cited_rule_ids: verifiedCited,
    remediation_steps:
      remediation.length > 0
        ? remediation
        : ["Contract terms align with Vendra baseline TPRM controls. Schedule annual review."],
  });

  return {
    mode: "Deterministic Mode" as const,
    guardrail: guard,
    result: output,
    risk,
  };
}

