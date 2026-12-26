"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  ApprovalRecord,
  Assessment,
  AuditLog,
  Contract,
  ContractClause,
  EvalCaseResult,
  UserRole,
  VendraState,
  Vendor,
} from "@/lib/types";
import { createInitialSeedState } from "@/lib/seedData";
import {
  checkDuplicateVendor,
  computeCancelByDate,
  computeVendorRisk,
} from "@/lib/riskEngine";

const STORAGE_KEY = "vendra_demo_state_v1";

interface AddVendorInput {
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
  cert_expiry: string | null;
  has_dpa_72h: boolean;
  has_liability_cap: boolean;
  has_encryption_mfa: boolean;
  renewal_date: string;
  notice_period_days: number;
}

interface VendraContextValue {
  state: VendraState;
  hydrated: boolean;
  setRole: (role: UserRole) => void;
  resetDemoState: () => void;
  addVendor: (
    input: AddVendorInput
  ) => { ok: true; vendor: Vendor } | { ok: false; error: string; matchedVendorId?: string };
  deleteVendor: (vendorId: string) => void;
  recordAssessment: (
    vendorId: string,
    assessment: Assessment,
    guardrailStatus: AuditLog["guardrail_status"],
    extraNote?: string
  ) => void;
  recordContractScan: (
    contractId: string,
    vendorId: string,
    clauses: ContractClause[],
    citedRuleIds: string[],
    guardrailStatus: AuditLog["guardrail_status"]
  ) => void;
  submitApprovalDecision: (
    vendorId: string,
    decision: "APPROVED_WITH_CONDITIONS" | "REJECTED_BLOCKED",
    conditions: string
  ) => { ok: boolean; error?: string };
  toggleRule: (ruleId: string) => { ok: boolean; error?: string };
  updateHitlThreshold: (threshold: number) => { ok: boolean; error?: string };
  saveEvalRuns: (runs: EvalCaseResult[]) => void;
  appendAuditLog: (entry: Omit<AuditLog, "id" | "timestamp">) => void;
}

const VendraContext = createContext<VendraContextValue | null>(null);

export function VendraProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<VendraState>(() => createInitialSeedState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VendraState;
        if (parsed && Array.isArray(parsed.vendors) && Array.isArray(parsed.rules)) {
          setState(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const roleLabel = (role: UserRole) =>
    role === "demo-admin" ? "CISO / Risk Admin (Demo Admin)" : "Procurement Analyst (Demo User)";

  const makeLog = (entry: Omit<AuditLog, "id" | "timestamp">): AuditLog => ({
    ...entry,
    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toISOString(),
  });

  const value = useMemo<VendraContextValue>(
    () => ({
      state,
      hydrated,

      setRole: (role: UserRole) => {
        setState((prev) => ({ ...prev, role }));
      },

      resetDemoState: () => {
        const fresh = createInitialSeedState();
        try {
          window.sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
        setState(fresh);
      },

      appendAuditLog: (entry) => {
        setState((prev) => ({
          ...prev,
          auditLogs: [makeLog(entry), ...prev.auditLogs],
        }));
      },

      addVendor: (input) => {
        const dup = checkDuplicateVendor(state.vendors, input.domain, input.tax_bin);
        if (dup.duplicate) {
          const msg = `Duplicate ${dup.field === "tax_bin" ? "BIN / Tax ID" : "Domain"} blocked — already registered under ${dup.existingVendor?.name} (${dup.existingVendor?.id}).`;
          setState((prev) => ({
            ...prev,
            auditLogs: [
              makeLog({
                actor_role: roleLabel(prev.role),
                action: "DUPLICATE_VENDOR_BLOCKED",
                entity_id: dup.existingVendor?.id ?? input.tax_bin,
                before_json: null,
                after_json: {
                  attempted_name: input.name,
                  attempted_domain: input.domain,
                  attempted_bin: input.tax_bin,
                  matched_field: dup.field,
                },
                cited_rule_ids: ["TPRM-08"],
                guardrail_status: "BLOCKED_DUPLICATE",
              }),
              ...prev.auditLogs,
            ],
          }));
          return { ok: false, error: msg, matchedVendorId: dup.existingVendor?.id };
        }

        const nextNum = state.vendors.length + 1;
        const id = `VND-${String(nextNum).padStart(3, "0")}`;
        const contractId = `CTR-${String(nextNum).padStart(3, "0")}`;

        const contract: Contract = {
          id: contractId,
          vendor_id: id,
          contract_title: `${input.name} Master Service Agreement`,
          annual_value_usd: input.annual_spend_usd,
          renewal_date: input.renewal_date,
          notice_period_days: input.notice_period_days,
          cancel_by_date: computeCancelByDate(input.renewal_date, input.notice_period_days),
          raw_clauses_text: `${
            input.has_liability_cap
              ? "Mutual liability cap >= 1x annual fees."
              : "Uncapped customer liability and one-sided indemnity."
          } ${
            input.has_dpa_72h
              ? "Signed GDPR/PDPA DPA with <=72h breach SLA."
              : "Missing signed DPA and <=72h breach notification SLA."
          } Auto-renews unless ${input.notice_period_days}-day prior notice is sent.`,
        };

        const draftVendor: Vendor = {
          id,
          name: input.name,
          domain: input.domain.trim().toLowerCase(),
          tax_bin: input.tax_bin.trim().toUpperCase(),
          category: input.category,
          country: input.country,
          annual_spend_usd: input.annual_spend_usd,
          data_sensitivity: input.data_sensitivity,
          access_privilege: input.access_privilege,
          business_criticality: input.business_criticality,
          subprocessor_depth: input.subprocessor_depth,
          spend_exposure: input.spend_exposure,
          primary_subprocessor: input.primary_subprocessor,
          cert_type: input.cert_type,
          cert_expiry: input.cert_expiry,
          has_dpa_72h: input.has_dpa_72h,
          has_liability_cap: input.has_liability_cap,
          has_encryption_mfa: input.has_encryption_mfa,
          status: "PENDING_APPROVAL",
          consent_captured: true,
          data_label: "Synthetic Sample Data",
          created_at: new Date().toISOString(),
        };

        const rb = computeVendorRisk(draftVendor, {
          contract,
          hitlThreshold: state.hitlThreshold,
          activeRuleIds: state.rules.filter((r) => r.active).map((r) => r.rule_id),
        });

        draftVendor.status = rb.requires_hitl ? "PENDING_APPROVAL" : "APPROVED";

        const assessment: Assessment = {
          id: `ASM-${String(state.assessments.length + 1).padStart(3, "0")}`,
          vendor_id: id,
          inherent_score: rb.inherent_score,
          mitigation_credit: rb.mitigation_credit,
          penalty: rb.penalty,
          residual_score: rb.residual_score,
          risk_tier: rb.risk_tier,
          mode: "Deterministic Mode",
          cited_rule_ids: rb.cited_rule_ids,
          summary: `Onboarded ${draftVendor.name} with Residual Risk ${rb.residual_score}/100 (${rb.risk_tier}).`,
          guardrail_status: "PASSED",
          created_at: new Date().toISOString(),
        };

        const approval: ApprovalRecord | null = rb.requires_hitl
          ? {
              id: `APR-${String(state.approvals.length + 1).padStart(3, "0")}`,
              vendor_id: id,
              risk_score_at_request: rb.residual_score,
              decision: "PENDING",
              conditions: rb.hitl_reasons.join("; "),
              decided_by_role: "Awaiting CISO / Risk Admin",
              decided_at: new Date().toISOString(),
            }
          : null;

        setState((prev) => ({
          ...prev,
          vendors: [draftVendor, ...prev.vendors],
          contracts: [contract, ...prev.contracts],
          assessments: [assessment, ...prev.assessments],
          approvals: approval ? [approval, ...prev.approvals] : prev.approvals,
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "VENDOR_ONBOARDED",
              entity_id: id,
              before_json: null,
              after_json: {
                name: draftVendor.name,
                residual_score: rb.residual_score,
                risk_tier: rb.risk_tier,
                status: draftVendor.status,
              },
              cited_rule_ids: rb.cited_rule_ids,
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));

        return { ok: true, vendor: draftVendor };
      },

      deleteVendor: (vendorId) => {
        const target = state.vendors.find((v) => v.id === vendorId);
        if (!target) return;
        setState((prev) => ({
          ...prev,
          vendors: prev.vendors.filter((v) => v.id !== vendorId),
          contracts: prev.contracts.filter((c) => c.vendor_id !== vendorId),
          assessments: prev.assessments.filter((a) => a.vendor_id !== vendorId),
          approvals: prev.approvals.filter((a) => a.vendor_id !== vendorId),
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "VENDOR_DATA_DELETED_CONSENT_ERASE",
              entity_id: vendorId,
              before_json: { name: target.name, domain: target.domain },
              after_json: { deleted: true, policy: "TPRM-10 Right to Erasure" },
              cited_rule_ids: ["TPRM-10"],
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));
      },

      recordAssessment: (vendorId, assessment, guardrailStatus, extraNote) => {
        setState((prev) => ({
          ...prev,
          assessments: [assessment, ...prev.assessments.filter((a) => a.vendor_id !== vendorId)],
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action:
                guardrailStatus === "SECURITY_INJECTION_BLOCKED"
                  ? "SECURITY_INJECTION_BLOCKED"
                  : "AI_ASSESSMENT_EXECUTED",
              entity_id: vendorId,
              before_json: extraNote ? { note_excerpt: extraNote.slice(0, 100) } : null,
              after_json: {
                residual_score: assessment.residual_score,
                risk_tier: assessment.risk_tier,
                mode: assessment.mode,
              },
              cited_rule_ids: assessment.cited_rule_ids,
              guardrail_status: guardrailStatus,
            }),
            ...prev.auditLogs,
          ],
        }));
      },

      recordContractScan: (contractId, vendorId, clauses, citedRuleIds, guardrailStatus) => {
        setState((prev) => ({
          ...prev,
          contractClauses: [
            ...clauses,
            ...prev.contractClauses.filter((c) => c.contract_id !== contractId),
          ],
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "CONTRACT_CLAUSE_SCAN",
              entity_id: vendorId,
              before_json: { contract_id: contractId },
              after_json: { clauses_flagged: clauses.length, cited_rules: citedRuleIds },
              cited_rule_ids: citedRuleIds,
              guardrail_status: guardrailStatus,
            }),
            ...prev.auditLogs,
          ],
        }));
      },

      submitApprovalDecision: (vendorId, decision, conditions) => {
        const vendor = state.vendors.find((v) => v.id === vendorId);
        if (!vendor) return { ok: false, error: "Vendor not found" };

        const contract = state.contracts.find((c) => c.vendor_id === vendorId);
        const rb = computeVendorRisk(vendor, {
          contract,
          hitlThreshold: state.hitlThreshold,
        });

        const newStatus =
          decision === "APPROVED_WITH_CONDITIONS"
            ? "APPROVED_WITH_CONDITIONS"
            : "REJECTED_BLOCKED";

        const record: ApprovalRecord = {
          id: `APR-${Math.floor(100 + Math.random() * 900)}`,
          vendor_id: vendorId,
          risk_score_at_request: rb.residual_score,
          decision,
          conditions:
            conditions.trim() ||
            (decision === "APPROVED_WITH_CONDITIONS"
              ? "Approved with 30-day remediation SLA for cited TPRM gaps."
              : "Rejected & Blocked pending security remediation."),
          decided_by_role: roleLabel(state.role),
          decided_at: new Date().toISOString(),
        };

        setState((prev) => ({
          ...prev,
          vendors: prev.vendors.map((v) =>
            v.id === vendorId ? { ...v, status: newStatus } : v
          ),
          approvals: [record, ...prev.approvals.filter((a) => a.vendor_id !== vendorId)],
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action:
                decision === "APPROVED_WITH_CONDITIONS"
                  ? "HITL_APPROVE_WITH_CONDITIONS"
                  : "HITL_REJECT_AND_BLOCK",
              entity_id: vendorId,
              before_json: { status: vendor.status, residual_score: rb.residual_score },
              after_json: { status: newStatus, conditions: record.conditions },
              cited_rule_ids: rb.cited_rule_ids,
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));

        return { ok: true };
      },

      toggleRule: (ruleId) => {
        if (state.role !== "demo-admin") {
          return {
            ok: false,
            error: "RBAC Denied: Only CISO / Risk Admin (Demo Admin) can toggle global TPRM rules.",
          };
        }
        const target = state.rules.find((r) => r.rule_id === ruleId);
        if (!target) return { ok: false, error: "Rule not found" };
        const nextActive = !target.active;

        setState((prev) => ({
          ...prev,
          rules: prev.rules.map((r) =>
            r.rule_id === ruleId ? { ...r, active: nextActive } : r
          ),
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "ADMIN_RULE_TOGGLED",
              entity_id: ruleId,
              before_json: { rule_id: ruleId, active: target.active },
              after_json: { rule_id: ruleId, active: nextActive },
              cited_rule_ids: [ruleId],
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));
        return { ok: true };
      },

      updateHitlThreshold: (threshold) => {
        if (state.role !== "demo-admin") {
          return {
            ok: false,
            error: "RBAC Denied: Only CISO / Risk Admin (Demo Admin) can edit the HITL threshold.",
          };
        }
        const clamped = Math.max(50, Math.min(90, Math.round(threshold)));
        const before = state.hitlThreshold;
        setState((prev) => ({
          ...prev,
          hitlThreshold: clamped,
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "ADMIN_HITL_THRESHOLD_UPDATED",
              entity_id: "GLOBAL_HITL_GATE",
              before_json: { critical_hitl_threshold: before },
              after_json: { critical_hitl_threshold: clamped },
              cited_rule_ids: ["TPRM-01", "TPRM-04"],
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));
        return { ok: true };
      },

      saveEvalRuns: (runs) => {
        const passed = runs.filter((r) => r.passed).length;
        setState((prev) => ({
          ...prev,
          evalRuns: runs,
          auditLogs: [
            makeLog({
              actor_role: roleLabel(prev.role),
              action: "AI_EVAL_SUITE_EXECUTED",
              entity_id: "EVAL-10-CASES",
              before_json: null,
              after_json: { passed, total: runs.length, pass_rate: `${passed}/${runs.length}` },
              cited_rule_ids: ["TPRM-01", "TPRM-04", "TPRM-05", "TPRM-06", "TPRM-12"],
              guardrail_status: "PASSED",
            }),
            ...prev.auditLogs,
          ],
        }));
      },
    }),
    [state, hydrated]
  );

  return <VendraContext.Provider value={value}>{children}</VendraContext.Provider>;
}

export function useVendra() {
  const ctx = useContext(VendraContext);
  if (!ctx) throw new Error("useVendra must be used inside VendraProvider");
  return ctx;
}

