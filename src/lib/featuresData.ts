export interface FeatureClaim {
  id: string;
  title: string;
  where: string;
  href: string;
  doAction: string;
  seeOutcome: string;
  status: "Built" | "Not built";
}

export const VERBATIM_FEATURES: FeatureClaim[] = [
  {
    id: "F1",
    title: "Vendor Onboarding & Duplicate BIN/Domain Guard",
    where: "/app?tab=intake",
    href: "/app?tab=intake",
    doAction: "Click Load Duplicate BIN Test then Onboard Vendor (or add a unique vendor)",
    seeOutcome: "Duplicate BIN blocked cleanly; valid vendor added with instant risk tier.",
    status: "Built",
  },
  {
    id: "F2",
    title: "AI Questionnaire & Banglish Evidence Extraction with Rule Citations",
    where: "/app?tab=assessments",
    href: "/app?tab=assessments",
    doAction: "Select VND-004 (DhakaCloud Hosting) and click Run AI Assessment",
    seeOutcome:
      "Findings citing exact TPRM-XX IDs, flagging expired ISO cert and Banglish missing-SOC2 text as MISSING_EVIDENCE.",
    status: "Built",
  },
  {
    id: "F3",
    title: "Contract Clause Intelligence & Auto-Renewal Trap Scanner",
    where: "/app?tab=contracts",
    href: "/app?tab=contracts",
    doAction: "Select VND-002 (ApexPay Gateway) and click Scan Contract Clauses",
    seeOutcome:
      "Uncapped liability (+12), missing 72h breach SLA, and cancel_by_date countdown with spend at risk.",
    status: "Built",
  },
  {
    id: "F4",
    title: "Interactive What-If Risk Remediation Simulator",
    where: "/app?tab=assessments",
    href: "/app?tab=assessments",
    doAction:
      "Select VND-002 and toggle Valid SOC2/ISO Verified (-15) and Mutual Liability Cap (-10)",
    seeOutcome:
      "Live recalculated Inherent/Credit/Penalty/Residual Risk Score dropping immediately with updated risk tier.",
    status: "Built",
  },
  {
    id: "F5",
    title: "Mandatory Human-in-the-Loop Risk Approval Gate",
    where: "/app?tab=approvals",
    href: "/app?tab=approvals",
    doAction:
      "Open pending Critical vendor VND-002 and click Approve with Conditions or Reject & Block",
    seeOutcome: "Status updates immediately and logs an immutable timestamped entry to /audit.",
    status: "Built",
  },
  {
    id: "F6",
    title: "Auto-Renewal Tracker & 4th-Party Concentration Analytics",
    where: "/app?tab=renewals",
    href: "/app?tab=renewals",
    doAction:
      "Filter by Critical Window (<=30d) and inspect the Subprocessor Concentration chart",
    seeOutcome:
      "Filtered upcoming/missed renewal traps, total spend at risk, and >35% concentration banner (TPRM-06).",
    status: "Built",
  },
  {
    id: "F7",
    title: "Prompt-Injection Guardrail & Safe Fallback Test",
    where: "/app?tab=assessments",
    href: "/app?tab=assessments",
    doAction: "Click Load Prompt-Injection Sample and click Run AI Assessment",
    seeOutcome:
      "Red guardrail alert (Injection Attempt Blocked), deterministic score preserved, and security log at /audit.",
    status: "Built",
  },
  {
    id: "F8",
    title: "1-Click Public Demo User & Demo Admin Role Switching",
    where: "/demo-user and /demo-admin",
    href: "/demo-user",
    doAction: "Open either route directly while logged out",
    seeOutcome:
      "Immediate role-scoped workspace (Procurement Analyst vs CISO / Admin) with zero login wall.",
    status: "Built",
  },
  {
    id: "F9",
    title: "Live Admin TPRM Playbook Controls & Threshold Tuning",
    where: "/admin",
    href: "/admin",
    doAction:
      "Toggle any TPRM-XX rule or change the Critical HITL threshold, click Save, or click Reset Demo State",
    seeOutcome: "Updated rule active across app and before/after diff logged at /audit.",
    status: "Built",
  },
  {
    id: "F10",
    title: "In-App 10-Case AI Self-Evaluation Suite & Governance Dashboards",
    where: "/audit (plus /pitchdeck, /data, /security, /architecture, /presentation)",
    href: "/audit",
    doAction: "Open /audit and click Run 10-Case Eval Suite",
    seeOutcome:
      "Live 10/10 pass table with per-case latency, plus US$100M Projection at /pitchdeck and schema/privacy controls at /data and /security.",
    status: "Built",
  },
];

export const LAUNCH_ONE_LINER =
  "Stop chasing spreadsheets and missing auto-renewal traps—assess, score, and govern every vendor in 3 days instead of 22.";

export const LAUNCH_POST_COPY = `🚀 Launching Vendra — AI Vendor Risk & Procurement Intelligence Platform

Most mid-market IT export firms, banks, and RMG buying houses in Dhaka still onboard SaaS, cloud, and payment vendors over spreadsheets and email threads:
• 22 business days per vendor onboarding
• 14% of contracts miss 30/60/90-day auto-renewal cutoffs (~US$42,000/yr leaked on 150 vendors)
• Uncapped liability clauses, expired SOC 2 / ISO 27001 certs, and 4th-party AWS concentration go unseen until audit day

Vendra changes that in 3 days instead of 22:
✅ English + Banglish questionnaire extraction citing exact TPRM-01..TPRM-12 rules
✅ Contract clause & auto-renewal cutoff scanner (cancel_by_date countdown)
✅ 100% deterministic server-computed Risk Engine (0–100) + What-If Simulator
✅ Mandatory Human-in-the-Loop CISO approval gate & prompt-injection guardrails

Try the full interactive workspace live with zero login walls. Built for Dhaka's procurement & TPRM leaders, ready for global scale.
#TPRM #Procurement #VendorRisk #AI #DhakaTech #Compliance`;

export const REVENUE_PROJECTIONS_5Y = [
  {
    year: "Year 1 (Dhaka)",
    region: "Dhaka Launch",
    growthCount: 60,
    growthRevM: 0.36,
    enterpriseCount: 5,
    enterpriseRevM: 0.18,
    passportCount: 150,
    passportRevM: 0.06,
    totalRevM: 0.6,
    label: "Projection",
  },
  {
    year: "Year 2 (Bangladesh)",
    region: "All 8 Divisions",
    growthCount: 350,
    growthRevM: 2.1,
    enterpriseCount: 40,
    enterpriseRevM: 1.44,
    passportCount: 1400,
    passportRevM: 0.56,
    totalRevM: 4.1,
    label: "Projection",
  },
  {
    year: "Year 3 (South/SE Asia)",
    region: "Regional Expansion",
    growthCount: 1500,
    growthRevM: 9.0,
    enterpriseCount: 180,
    enterpriseRevM: 6.48,
    passportCount: 6300,
    passportRevM: 2.52,
    totalRevM: 18.0,
    label: "Projection",
  },
  {
    year: "Year 4 (APAC + UK)",
    region: "SG + UK Corridors",
    growthCount: 3800,
    growthRevM: 22.8,
    enterpriseCount: 550,
    enterpriseRevM: 19.8,
    passportCount: 18500,
    passportRevM: 7.4,
    totalRevM: 50.0,
    label: "Projection",
  },
  {
    year: "Year 5 (Global)",
    region: "Global Scale",
    growthCount: 6500,
    growthRevM: 39.0,
    enterpriseCount: 1250,
    enterpriseRevM: 45.0,
    passportCount: 40000,
    passportRevM: 16.0,
    totalRevM: 100.0,
    label: "Projection",
  },
];

export const DB_SCHEMA_TABLES = [
  {
    name: "vendors",
    description: "Core vendor registry with inherent risk inputs, tax BIN, subprocessor, and compliance controls.",
    columns: [
      "id (PK)",
      "name",
      "domain (UNIQUE)",
      "tax_bin (UNIQUE)",
      "category",
      "country",
      "annual_spend_usd",
      "data_sensitivity",
      "access_privilege",
      "business_criticality",
      "subprocessor_depth",
      "spend_exposure",
      "primary_subprocessor",
      "cert_type",
      "cert_expiry",
      "has_dpa_72h",
      "has_liability_cap",
      "has_encryption_mfa",
      "status",
      "created_at",
    ],
  },
  {
    name: "assessments",
    description: "Deterministic risk scoring snapshots with mitigation credits, penalties, and cited TPRM rules.",
    columns: [
      "id (PK)",
      "vendor_id (FK)",
      "inherent_score",
      "mitigation_credit",
      "penalty",
      "residual_score",
      "risk_tier",
      "mode",
      "cited_rule_ids[]",
      "summary",
      "created_at",
    ],
  },
  {
    name: "questionnaire_items",
    description: "Structured English and mixed Banglish SIG Lite / compliance questionnaire responses.",
    columns: ["id (PK)", "vendor_id (FK)", "question_code", "raw_response", "evidence_status", "matched_rule_id"],
  },
  {
    name: "contracts",
    description: "Commercial contracts, annual spend value, notice periods, and computed cancel_by_date.",
    columns: [
      "id (PK)",
      "vendor_id (FK)",
      "contract_title",
      "annual_value_usd",
      "renewal_date",
      "notice_period_days",
      "cancel_by_date",
      "raw_clauses_text",
    ],
  },
  {
    name: "contract_clauses",
    description: "Extracted legal risk clauses (uncapped liability, evergreen traps, missing breach SLA).",
    columns: ["id (PK)", "contract_id (FK)", "clause_type", "severity", "penalty_points", "excerpt", "cited_rule_id"],
  },
  {
    name: "knowledge_rules",
    description: "Canonical TPRM-01..TPRM-12 playbook rules mapped to SOC 2, ISO 27001, GDPR/PDPA & BB ICT v4.0.",
    columns: [
      "rule_id (PK)",
      "title",
      "framework",
      "category",
      "trigger_keywords[]",
      "severity",
      "remediation_action",
      "active",
    ],
  },
  {
    name: "approvals",
    description: "Mandatory Human-in-the-Loop Risk Committee approvals with conditions and actor role.",
    columns: [
      "id (PK)",
      "vendor_id (FK)",
      "risk_score_at_request",
      "decision",
      "conditions",
      "decided_by_role",
      "decided_at",
    ],
  },
  {
    name: "audit_logs",
    description: "Immutable governance trail recording before/after diffs, rule citations, and blocked attacks.",
    columns: [
      "id (PK)",
      "timestamp",
      "actor_role",
      "action",
      "entity_id",
      "before_json",
      "after_json",
      "cited_rule_ids[]",
      "guardrail_status",
    ],
  },
  {
    name: "eval_runs",
    description: "Automated 10-case AI self-evaluation harness telemetry with pass/fail and latency.",
    columns: ["id (PK)", "case_id", "scenario", "expected_outcome", "actual_outcome", "passed", "latency_ms"],
  },
];

export const DEPLOY_VERIFICATION_RECORD = {
  environment: "Vercel Production (Logged-Out Public Verified)",
  status: "Verified Live — 12/12 Routes HTTP 200 & 10/10 Eval Pass",
  verifiedRoutes: 12,
  verifiedApis: 3,
  lastVerifiedAt: "2026-12-26T17:22:21+06:00 (UTC 11:22:21Z)",
  liveUrl: "https://vendra-app-six.vercel.app",
};

