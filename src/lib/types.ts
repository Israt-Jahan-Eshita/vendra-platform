export type UserRole = "demo-user" | "demo-admin";

export type RiskTier = "Low" | "Medium" | "High" | "Critical";

export type VendorStatus =
  | "APPROVED"
  | "APPROVED_WITH_CONDITIONS"
  | "PENDING_APPROVAL"
  | "REJECTED_BLOCKED";

export type RenewalStatus =
  | "MISSED_LOCKED"
  | "CRITICAL_WINDOW"
  | "UPCOMING"
  | "SAFE";

export interface Vendor {
  id: string;
  name: string;
  domain: string;
  tax_bin: string;
  category: string;
  country: string;
  annual_spend_usd: number;
  data_sensitivity: number;
  access_privilege: number;
  business_criticality: number;
  subprocessor_depth: number;
  spend_exposure: number;
  primary_subprocessor: string;
  cert_type: "SOC 2 Type II" | "ISO 27001" | "PCI-DSS" | "None";
  cert_expiry: string | null; // YYYY-MM-DD
  has_dpa_72h: boolean;
  has_liability_cap: boolean;
  has_encryption_mfa: boolean;
  status: VendorStatus;
  consent_captured: boolean;
  data_label: "Synthetic Sample Data";
  created_at: string;
}

export interface RiskBreakdown {
  inherent_score: number;
  mitigation_credit: number;
  penalty: number;
  residual_score: number;
  risk_tier: RiskTier;
  risk_tier_label: string;
  is_cert_expired: boolean;
  has_valid_cert: boolean;
  uncapped_liability: boolean;
  renewal_window_penalty: boolean;
  requires_hitl: boolean;
  hitl_reasons: string[];
  cited_rule_ids: string[];
  credit_items: { label: string; points: number; active: boolean }[];
  penalty_items: { label: string; points: number; active: boolean; ruleId: string }[];
}

export interface Assessment {
  id: string;
  vendor_id: string;
  inherent_score: number;
  mitigation_credit: number;
  penalty: number;
  residual_score: number;
  risk_tier: RiskTier;
  mode: "Deterministic Mode" | "LLM + Deterministic Mode";
  cited_rule_ids: string[];
  summary: string;
  evidence_findings?: EvidenceFinding[];
  missing_evidence?: string[];
  guardrail_status?: "PASSED" | "SECURITY_INJECTION_BLOCKED" | "PII_REDACTED";
  created_at: string;
}

export interface EvidenceFinding {
  item: string;
  status: "VERIFIED" | "MISSING_EVIDENCE" | "EXPIRED" | "FLAGGED";
  rule_id: string;
  detail: string;
}

export interface QuestionnaireItem {
  id: string;
  vendor_id: string;
  question_code: string;
  raw_response: string;
  evidence_status: "VERIFIED" | "MISSING_EVIDENCE" | "EXPIRED" | "FLAGGED";
  matched_rule_id: string;
}

export interface Contract {
  id: string;
  vendor_id: string;
  contract_title: string;
  annual_value_usd: number;
  renewal_date: string; // YYYY-MM-DD
  notice_period_days: number;
  cancel_by_date: string; // YYYY-MM-DD
  raw_clauses_text: string;
}

export interface ContractClause {
  id: string;
  contract_id: string;
  clause_type:
    | "uncapped_liability"
    | "auto_renewal_trap"
    | "breach_sla_gap"
    | "subprocessor_lock"
    | "data_deletion_gap"
    | "compliant_term";
  severity: "Critical" | "High" | "Medium" | "Low";
  penalty_points: number;
  excerpt: string;
  cited_rule_id: string;
}

export interface KnowledgeRule {
  rule_id: string;
  title: string;
  framework: string;
  category: string;
  trigger_keywords: string[];
  severity: "Critical" | "High" | "Medium" | "Low";
  remediation_action: string;
  active: boolean;
}

export interface ApprovalRecord {
  id: string;
  vendor_id: string;
  risk_score_at_request: number;
  decision: "APPROVED" | "APPROVED_WITH_CONDITIONS" | "REJECTED_BLOCKED" | "PENDING";
  conditions: string;
  decided_by_role: string;
  decided_at: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor_role: string;
  action: string;
  entity_id: string;
  before_json: Record<string, unknown> | null;
  after_json: Record<string, unknown> | null;
  cited_rule_ids: string[];
  guardrail_status: "PASSED" | "SECURITY_INJECTION_BLOCKED" | "PII_REDACTED" | "BLOCKED_DUPLICATE";
}

export interface EvalCaseResult {
  id: string;
  case_id: string;
  scenario: string;
  expected_outcome: string;
  actual_outcome: string;
  passed: boolean;
  latency_ms: number;
}

export interface ConcentrationSummary {
  subprocessor: string;
  total_count: number;
  total_share_pct: number;
  high_critical_count: number;
  high_critical_share_pct: number;
  spend_usd: number;
  is_concentration_risk: boolean;
  vendor_ids: string[];
}

export interface VendraState {
  role: UserRole;
  hitlThreshold: number;
  vendors: Vendor[];
  assessments: Assessment[];
  questionnaireItems: QuestionnaireItem[];
  contracts: Contract[];
  contractClauses: ContractClause[];
  rules: KnowledgeRule[];
  approvals: ApprovalRecord[];
  auditLogs: AuditLog[];
  evalRuns: EvalCaseResult[];
}

