"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import { useVendra } from "@/context/VendraContext";
import { DEPLOY_VERIFICATION_RECORD } from "@/lib/featuresData";
import { RuleChip, SyntheticBadge } from "@/components/RiskBadges";
import { EvalCaseResult } from "@/lib/types";

export default function AuditPage() {
  const { state, saveEvalRuns } = useVendra();
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalMeta, setEvalMeta] = useState<{
    pass_rate: string;
    total_latency_ms: number;
    executed_at: string;
    mode: string;
  } | null>(null);

  const handleRunEvalSuite = async () => {
    setEvalLoading(true);
    try {
      const res = await fetch("/api/eval", { method: "POST" });
      const data = await res.json();
      if (data.ok && Array.isArray(data.results)) {
        saveEvalRuns(data.results as EvalCaseResult[]);
        setEvalMeta({
          pass_rate: data.pass_rate,
          total_latency_ms: data.total_latency_ms,
          executed_at: data.executed_at,
          mode: data.mode,
        });
      }
    } finally {
      setEvalLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
                <ClipboardList className="h-3.5 w-3.5" />
                Audit Trail &amp; 10-Case AI Self-Evaluation Suite (F10)
              </span>
              <SyntheticBadge />
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Immutable Governance Audit Log &amp; AI Verification Harness
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Every vendor intake, AI run, blocked prompt-injection attack, HITL approval, and admin
              rule change is recorded with before/after diffs and TPRM rule citations.
            </p>
          </div>
          <button
            type="button"
            disabled={evalLoading}
            onClick={handleRunEvalSuite}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-60"
          >
            <Play className="h-4 w-4" />
            {evalLoading ? "Executing 10 Cases..." : "Run 10-Case Eval Suite"}
          </button>
        </div>
      </div>

      {/* 10-Case AI Eval Suite Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-indigo-600" />
              In-App 10-Case AI Self-Evaluation Suite (POST /api/eval)
            </h2>
            <p className="text-xs text-slate-500">
              Verifies Low compliant, VND-002 exact math (100→76→54), Banglish VND-004, uncapped
              liability, missed renewal VND-003, duplicate BIN, &gt;35% concentration, prompt
              injection, Zod rejection, and score=70 boundary HITL.
            </p>
          </div>
          {evalMeta && (
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-bold text-emerald-800">
                PASS: {evalMeta.pass_rate}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                {evalMeta.total_latency_ms}ms · {evalMeta.mode}
              </span>
            </div>
          )}
        </div>

        {state.evalRuns.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600">
            Click <strong>Run 10-Case Eval Suite</strong> above to execute all 10 live synthetic
            verification checks against the server API and view pass/fail latency results.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2 pr-3">Case</th>
                  <th className="py-2 pr-3">Scenario</th>
                  <th className="py-2 pr-3">Expected Outcome</th>
                  <th className="py-2 pr-3">Actual Outcome</th>
                  <th className="py-2 pr-3">Latency</th>
                  <th className="py-2">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.evalRuns.map((ev) => (
                  <tr key={ev.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-3 font-mono font-bold text-indigo-700">
                      {ev.case_id}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">{ev.scenario}</td>
                    <td className="py-2.5 pr-3 text-slate-600">{ev.expected_outcome}</td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-800">
                      {ev.actual_outcome}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-slate-600">{ev.latency_ms}ms</td>
                    <td className="py-2.5">
                      {ev.passed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-bold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          PASS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 font-bold text-rose-700">
                          <XCircle className="h-3.5 w-3.5" />
                          FAIL
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Immutable Audit Log Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Immutable Audit Trail ({state.auditLogs.length} Events)
            </h2>
            <p className="text-xs text-slate-500">
              Session-persisted append-only governance ledger with rule citations and guardrail
              flags.
            </p>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-3">Timestamp / ID</th>
                <th className="py-2 pr-3">Actor Role</th>
                <th className="py-2 pr-3">Action &amp; Entity</th>
                <th className="py-2 pr-3">Before / After Diff</th>
                <th className="py-2 pr-3">Cited Rules</th>
                <th className="py-2">Guardrail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 align-top">
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-600">
                    <div className="font-bold text-slate-900">{log.id}</div>
                    <div>{new Date(log.timestamp).toLocaleString()}</div>
                  </td>
                  <td className="py-2.5 pr-3 font-medium text-slate-800">{log.actor_role}</td>
                  <td className="py-2.5 pr-3">
                    <div className="font-mono font-bold text-slate-900">{log.action}</div>
                    <div className="text-[11px] text-slate-500">Entity: {log.entity_id}</div>
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-[10px] text-slate-600 max-w-xs break-all">
                    {log.before_json && (
                      <div className="text-slate-500">
                        Before: {JSON.stringify(log.before_json)}
                      </div>
                    )}
                    {log.after_json && (
                      <div className="text-slate-800">
                        After: {JSON.stringify(log.after_json)}
                      </div>
                    )}
                  </td>
                  <td className="py-2.5 pr-3">
                    <div className="flex flex-wrap gap-1">
                      {log.cited_rule_ids.map((r) => (
                        <RuleChip key={r} ruleId={r} />
                      ))}
                    </div>
                  </td>
                  <td className="py-2.5">
                    {log.guardrail_status === "SECURITY_INJECTION_BLOCKED" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                        <ShieldAlert className="h-3 w-3" />
                        INJECTION BLOCKED
                      </span>
                    ) : log.guardrail_status === "BLOCKED_DUPLICATE" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        DUPLICATE BLOCKED
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        <ShieldCheck className="h-3 w-3" />
                        {log.guardrail_status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Deploy Verification Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-slate-900">Live Deployment Verification Status</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-4">Environment</th>
                <th className="py-2 pr-4">Routes Verified (HTTP 200)</th>
                <th className="py-2 pr-4">APIs Verified</th>
                <th className="py-2 pr-4">Last Verified Timestamp</th>
                <th className="py-2">Live URL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2.5 pr-4 font-semibold text-slate-900">
                  {DEPLOY_VERIFICATION_RECORD.environment}
                </td>
                <td className="py-2.5 pr-4 font-mono font-bold text-emerald-700">
                  {DEPLOY_VERIFICATION_RECORD.verifiedRoutes}/12 Public Routes
                </td>
                <td className="py-2.5 pr-4 font-mono font-bold text-emerald-700">
                  {DEPLOY_VERIFICATION_RECORD.verifiedApis}/3 Agent &amp; Eval APIs
                </td>
                <td className="py-2.5 pr-4 font-mono text-slate-700">
                  {DEPLOY_VERIFICATION_RECORD.lastVerifiedAt}
                </td>
                <td className="py-2.5 font-mono text-indigo-700">
                  {DEPLOY_VERIFICATION_RECORD.liveUrl}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

