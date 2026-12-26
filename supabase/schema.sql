-- Vendra: AI Vendor Risk & Procurement Intelligence Platform
-- PostgreSQL / Supabase 9-Table Schema (Production-Ready Adapter)
-- Primary Region: Dhaka / Singapore (ap-southeast-1) with Regional Pinning Support

CREATE TABLE IF NOT EXISTS vendors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  domain TEXT NOT NULL UNIQUE,
  tax_bin TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  country TEXT NOT NULL,
  annual_spend_usd NUMERIC(12, 2) NOT NULL DEFAULT 0,
  data_sensitivity INTEGER NOT NULL CHECK (data_sensitivity BETWEEN 0 AND 100),
  access_privilege INTEGER NOT NULL CHECK (access_privilege BETWEEN 0 AND 100),
  business_criticality INTEGER NOT NULL CHECK (business_criticality BETWEEN 0 AND 100),
  subprocessor_depth INTEGER NOT NULL CHECK (subprocessor_depth BETWEEN 0 AND 100),
  spend_exposure INTEGER NOT NULL CHECK (spend_exposure BETWEEN 0 AND 100),
  primary_subprocessor TEXT NOT NULL,
  cert_type TEXT NOT NULL,
  cert_expiry DATE,
  has_dpa_72h BOOLEAN NOT NULL DEFAULT FALSE,
  has_liability_cap BOOLEAN NOT NULL DEFAULT FALSE,
  has_encryption_mfa BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'PENDING_APPROVAL',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS assessments (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  inherent_score INTEGER NOT NULL CHECK (inherent_score BETWEEN 0 AND 100),
  mitigation_credit INTEGER NOT NULL CHECK (mitigation_credit BETWEEN 0 AND 45),
  penalty INTEGER NOT NULL CHECK (penalty BETWEEN 0 AND 30),
  residual_score INTEGER NOT NULL CHECK (residual_score BETWEEN 0 AND 100),
  risk_tier TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'Deterministic Mode',
  cited_rule_ids TEXT[] NOT NULL DEFAULT '{}',
  summary TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questionnaire_items (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  question_code TEXT NOT NULL,
  raw_response TEXT NOT NULL,
  evidence_status TEXT NOT NULL,
  matched_rule_id TEXT
);

CREATE TABLE IF NOT EXISTS contracts (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  contract_title TEXT NOT NULL,
  annual_value_usd NUMERIC(12, 2) NOT NULL DEFAULT 0,
  renewal_date DATE NOT NULL,
  notice_period_days INTEGER NOT NULL DEFAULT 30,
  cancel_by_date DATE NOT NULL,
  raw_clauses_text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contract_clauses (
  id TEXT PRIMARY KEY,
  contract_id TEXT NOT NULL REFERENCES contracts(id) ON DELETE CASCADE,
  clause_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  penalty_points INTEGER NOT NULL DEFAULT 0,
  excerpt TEXT NOT NULL,
  cited_rule_id TEXT
);

CREATE TABLE IF NOT EXISTS knowledge_rules (
  rule_id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  framework TEXT NOT NULL,
  category TEXT NOT NULL,
  trigger_keywords TEXT[] NOT NULL DEFAULT '{}',
  severity TEXT NOT NULL,
  remediation_action TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS approvals (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  risk_score_at_request INTEGER NOT NULL,
  decision TEXT NOT NULL,
  conditions TEXT,
  decided_by_role TEXT NOT NULL,
  decided_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  before_json JSONB,
  after_json JSONB,
  cited_rule_ids TEXT[] NOT NULL DEFAULT '{}',
  guardrail_status TEXT NOT NULL DEFAULT 'PASSED'
);

CREATE TABLE IF NOT EXISTS eval_runs (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL,
  scenario TEXT NOT NULL,
  expected_outcome TEXT NOT NULL,
  actual_outcome TEXT NOT NULL,
  passed BOOLEAN NOT NULL,
  latency_ms INTEGER NOT NULL
);

