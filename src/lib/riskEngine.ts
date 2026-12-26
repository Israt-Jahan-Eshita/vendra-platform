import {
  ConcentrationSummary,
  Contract,
  KnowledgeRule,
  RenewalStatus,
  RiskBreakdown,
  RiskTier,
  Vendor,
} from "./types";

const MS_PER_DAY = 86_400_000;

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDaysISO(baseISO: string, deltaDays: number): string {
  const [y, m, d] = baseISO.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function diffDaysISO(targetISO: string, referenceISO: string = getTodayISO()): number {
  const [ty, tm, td] = targetISO.split("-").map(Number);
  const [ry, rm, rd] = referenceISO.split("-").map(Number);
  const targetMs = Date.UTC(ty, tm - 1, td);
  const refMs = Date.UTC(ry, rm - 1, rd);
  return Math.round((targetMs - refMs) / MS_PER_DAY);
}

export function computeCancelByDate(renewalDateISO: string, noticePeriodDays: number): string {
  return addDaysISO(renewalDateISO, -noticePeriodDays);
}

export function computeRenewalWindow(
  renewalDateISO: string,
  noticePeriodDays: number,
  todayISO: string = getTodayISO()
): {
  cancel_by_date: string;
  days_until_cancel: number;
  status: RenewalStatus;
  penalty_triggered: boolean;
} {
  const cancel_by_date = computeCancelByDate(renewalDateISO, noticePeriodDays);
  const days_until_cancel = diffDaysISO(cancel_by_date, todayISO);
  let status: RenewalStatus = "SAFE";
  if (days_until_cancel < 0) status = "MISSED_LOCKED";
  else if (days_until_cancel <= 30) status = "CRITICAL_WINDOW";
  else if (days_until_cancel <= 60) status = "UPCOMING";

  return {
    cancel_by_date,
    days_until_cancel,
    status,
    penalty_triggered: days_until_cancel <= 30,
  };
}

export function getRiskTier(score: number): { tier: RiskTier; label: string } {
  if (score >= 85) return { tier: "Critical", label: "Critical (CISO Approval + Remediation)" };
  if (score >= 70) return { tier: "High", label: "High (Security Approval)" };
  if (score >= 40) return { tier: "Medium", label: "Medium (Procurement Review)" };
  return { tier: "Low", label: "Low (Auto-Eligible)" };
}

export function normalizeDomain(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
}

export function normalizeBin(raw: string): string {
  return raw.trim().toUpperCase().replace(/[\s-]+/g, "");
}

export function checkDuplicateVendor(
  vendors: Vendor[],
  domain: string,
  taxBin: string,
  excludeVendorId?: string
): { duplicate: boolean; field?: "domain" | "tax_bin"; existingVendor?: Vendor } {
  const normDomain = normalizeDomain(domain);
  const normBin = normalizeBin(taxBin);
  for (const v of vendors) {
    if (excludeVendorId && v.id === excludeVendorId) continue;
    if (normalizeBin(v.tax_bin) === normBin && normBin.length > 0) {
      return { duplicate: true, field: "tax_bin", existingVendor: v };
    }
    if (normalizeDomain(v.domain) === normDomain && normDomain.length > 0) {
      return { duplicate: true, field: "domain", existingVendor: v };
    }
  }
  return { duplicate: false };
}

export interface ComputeRiskOptions {
  contract?: Contract;
  todayISO?: string;
  hitlThreshold?: number;
  activeRuleIds?: string[];
  overrides?: {
    forceValidCert?: boolean;
    forceDpa72h?: boolean;
    forceLiabilityCap?: boolean;
    forceEncryptionMfa?: boolean;
    forceClearRenewalWindow?: boolean;
  };
}

/**
 * Exact Deterministic Risk Engine (Server & UI Shared Pure Function)
 * Never LLM-invented. Always reproducible.
 */
export function computeVendorRisk(
  vendor: Vendor,
  options: ComputeRiskOptions = {}
): RiskBreakdown {
  const todayISO = options.todayISO ?? getTodayISO();
  const hitlThreshold = options.hitlThreshold ?? 70;
  const ov = options.overrides ?? {};

  // 1. Inherent Risk (0-100)
  const inherent_score = Math.round(
    0.3 * vendor.data_sensitivity +
      0.25 * vendor.access_privilege +
      0.2 * vendor.business_criticality +
      0.15 * vendor.subprocessor_depth +
      0.1 * vendor.spend_exposure
  );

  // Determine certificate status
  const rawExpired =
    vendor.cert_type !== "None" &&
    vendor.cert_expiry !== null &&
    diffDaysISO(vendor.cert_expiry, todayISO) < 0;

  const is_cert_expired = ov.forceValidCert ? false : rawExpired;

  const has_valid_cert = ov.forceValidCert
    ? true
    : (vendor.cert_type === "SOC 2 Type II" || vendor.cert_type === "ISO 27001") &&
      vendor.cert_expiry !== null &&
      diffDaysISO(vendor.cert_expiry, todayISO) >= 0;

  const has_dpa = ov.forceDpa72h !== undefined ? ov.forceDpa72h : vendor.has_dpa_72h;
  const has_cap = ov.forceLiabilityCap !== undefined ? ov.forceLiabilityCap : vendor.has_liability_cap;
  const has_mfa = ov.forceEncryptionMfa !== undefined ? ov.forceEncryptionMfa : vendor.has_encryption_mfa;

  // 2. Control Mitigation Credit (0-45 max)
  const credit_items = [
    { label: "Unexpired SOC 2 Type II / ISO 27001", points: 15, active: has_valid_cert },
    { label: "Signed DPA (<=72h Breach SLA)", points: 10, active: has_dpa },
    { label: "Mutual Liability Cap (>=1x Fees)", points: 10, active: has_cap },
    { label: "AES-256 Encryption & Mandatory MFA", points: 10, active: has_mfa },
  ];
  const mitigation_credit = Math.min(
    45,
    credit_items.reduce((acc, item) => acc + (item.active ? item.points : 0), 0)
  );

  // Determine renewal notice penalty
  let renewal_window_penalty = false;
  if (!ov.forceClearRenewalWindow && options.contract) {
    const rw = computeRenewalWindow(
      options.contract.renewal_date,
      options.contract.notice_period_days,
      todayISO
    );
    renewal_window_penalty = rw.penalty_triggered;
  }

  const uncapped_liability = !has_cap;

  // 3. Risk Penalties (0-30 max)
  const penalty_items = [
    {
      label: "Uncapped Liability / One-Sided Indemnity",
      points: 12,
      active: uncapped_liability,
      ruleId: "TPRM-04",
    },
    {
      label: "Expired Security Certificate (SOC 2 / ISO 27001)",
      points: 12,
      active: is_cert_expired,
      ruleId: "TPRM-01",
    },
    {
      label: "Auto-Renewal Notice <=30d Away or Missed",
      points: 8,
      active: renewal_window_penalty,
      ruleId: "TPRM-05",
    },
  ];

  const rawPenalty = penalty_items.reduce((acc, item) => acc + (item.active ? item.points : 0), 0);
  const penalty = Math.min(30, rawPenalty);

  // 4. Residual Risk (0-100)
  const residual_score = Math.max(
    0,
    Math.min(100, Math.round(inherent_score - mitigation_credit + penalty))
  );
  const { tier: risk_tier, label: risk_tier_label } = getRiskTier(residual_score);

  // Cited rules
  const cited = new Set<string>();
  if (is_cert_expired || !has_valid_cert) cited.add("TPRM-01");
  if (!has_dpa) cited.add("TPRM-02");
  if (vendor.country === "Bangladesh" && residual_score >= 40) cited.add("TPRM-03");
  if (uncapped_liability) cited.add("TPRM-04");
  if (renewal_window_penalty) cited.add("TPRM-05");
  if (!has_mfa) cited.add("TPRM-07");

  // Filter by active rules if provided
  const cited_rule_ids = options.activeRuleIds
    ? Array.from(cited).filter((id) => options.activeRuleIds!.includes(id))
    : Array.from(cited);

  // Mandatory HITL check
  const hitl_reasons: string[] = [];
  if (residual_score >= hitlThreshold) {
    hitl_reasons.push(`Residual score ${residual_score} >= HITL threshold (${hitlThreshold})`);
  }
  if (is_cert_expired) {
    hitl_reasons.push("Expired security certificate (TPRM-01)");
  }
  if (uncapped_liability) {
    hitl_reasons.push("Uncapped liability / one-sided indemnity (TPRM-04)");
  }

  return {
    inherent_score,
    mitigation_credit,
    penalty,
    residual_score,
    risk_tier,
    risk_tier_label,
    is_cert_expired,
    has_valid_cert,
    uncapped_liability,
    renewal_window_penalty,
    requires_hitl: hitl_reasons.length > 0,
    hitl_reasons,
    cited_rule_ids,
    credit_items,
    penalty_items,
  };
}

export function computeSubprocessorConcentration(
  vendors: Vendor[],
  contracts: Contract[],
  hitlThreshold: number = 70
): {
  breakdown: ConcentrationSummary[];
  hasConcentrationRisk: boolean;
  topConcentration: ConcentrationSummary | null;
} {
  const contractMap = new Map(contracts.map((c) => [c.vendor_id, c]));
  const totalVendors = vendors.length || 1;

  const highCritVendors = vendors.filter((v) => {
    const rb = computeVendorRisk(v, {
      contract: contractMap.get(v.id),
      hitlThreshold,
    });
    return rb.risk_tier === "High" || rb.risk_tier === "Critical";
  });
  const totalHighCrit = highCritVendors.length || 1;

  const groups = new Map<
    string,
    {
      total_count: number;
      high_critical_count: number;
      spend_usd: number;
      vendor_ids: string[];
    }
  >();

  for (const v of vendors) {
    const rb = computeVendorRisk(v, {
      contract: contractMap.get(v.id),
      hitlThreshold,
    });
    const isHC = rb.risk_tier === "High" || rb.risk_tier === "Critical";
    const cur = groups.get(v.primary_subprocessor) ?? {
      total_count: 0,
      high_critical_count: 0,
      spend_usd: 0,
      vendor_ids: [],
    };
    cur.total_count += 1;
    if (isHC) cur.high_critical_count += 1;
    cur.spend_usd += v.annual_spend_usd;
    cur.vendor_ids.push(v.id);
    groups.set(v.primary_subprocessor, cur);
  }

  const breakdown: ConcentrationSummary[] = Array.from(groups.entries())
    .map(([subprocessor, g]) => {
      const total_share_pct = Math.round((g.total_count / totalVendors) * 1000) / 10;
      const high_critical_share_pct =
        Math.round((g.high_critical_count / totalHighCrit) * 1000) / 10;
      return {
        subprocessor,
        total_count: g.total_count,
        total_share_pct,
        high_critical_count: g.high_critical_count,
        high_critical_share_pct,
        spend_usd: g.spend_usd,
        is_concentration_risk: high_critical_share_pct > 35,
        vendor_ids: g.vendor_ids,
      };
    })
    .sort((a, b) => b.high_critical_share_pct - a.high_critical_share_pct);

  const topConcentration = breakdown.find((b) => b.is_concentration_risk) ?? null;

  return {
    breakdown,
    hasConcentrationRisk: Boolean(topConcentration),
    topConcentration,
  };
}

export function matchActiveRulesForText(text: string, rules: KnowledgeRule[]): KnowledgeRule[] {
  const lower = text.toLowerCase();
  return rules.filter(
    (r) => r.active && r.trigger_keywords.some((kw) => lower.includes(kw.toLowerCase()))
  );
}

