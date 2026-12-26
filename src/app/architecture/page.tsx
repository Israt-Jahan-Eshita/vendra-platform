import React from "react";
import { ArrowRight, Cpu, Database, Lock, Server, ShieldCheck, Workflow } from "lucide-react";

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
          <Workflow className="h-3.5 w-3.5" />
          System Architecture &amp; 3-Agent Harness
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Deterministic Math Core + Scoped AI Extraction Boundary
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Vendra isolates unstructured text extraction inside read-only agent harnesses while
          enforcing all risk scoring, renewal date math, and approval gates deterministically on the
          server.
        </p>
      </div>

      {/* Visual System Pipeline Diagram */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4">
          End-to-End Request &amp; Agent Harness Pipeline
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5 items-stretch">
          {[
            {
              step: "1. Next.js 15 UI",
              icon: Server,
              color: "border-slate-300 bg-slate-50",
              lines: [
                "12 public zero-login routes",
                "sessionStorage state + Reset",
                "RBAC: Demo User vs Admin",
              ],
            },
            {
              step: "2. GuardrailVerifierAgent",
              icon: Lock,
              color: "border-rose-300 bg-rose-50",
              lines: [
                "Blocks prompt injection",
                "Masks PII (Email/Phone/NID)",
                "Strict Zod input/output check",
              ],
            },
            {
              step: "3. QuestionnaireIntakeAgent",
              icon: Cpu,
              color: "border-indigo-300 bg-indigo-50",
              lines: [
                "READ-ONLY tool scope",
                "English + Banglish parsing",
                "Cites verified TPRM-01..12",
              ],
            },
            {
              step: "4. ContractAndRiskAgent",
              icon: ShieldCheck,
              color: "border-emerald-300 bg-emerald-50",
              lines: [
                "Extracts legal clause flags",
                "Calls computeVendorRisk()",
                "Exact cancel_by_date math",
              ],
            },
            {
              step: "5. HITL Gate & Audit",
              icon: Database,
              color: "border-amber-300 bg-amber-50",
              lines: [
                "Score >=70 / Expired / Uncapped",
                "Mandatory CISO sign-off",
                "Immutable /audit + SQL DDL",
              ],
            },
          ].map((node, idx) => {
            const Icon = node.icon;
            return (
              <div
                key={node.step}
                className={`relative rounded-xl border-2 p-4 flex flex-col justify-between ${node.color}`}
              >
                <div>
                  <div className="flex items-center gap-2 font-bold text-xs text-slate-900">
                    <Icon className="h-4 w-4 shrink-0" />
                    {node.step}
                  </div>
                  <ul className="mt-2 space-y-1 text-[11px] text-slate-700 list-disc pl-3.5">
                    {node.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
                {idx < 4 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-300 text-slate-600 shadow-sm">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Deterministic vs Neural Boundary Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Deterministic Server vs. Neural AI Boundary
          </h2>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2 pr-3">Task</th>
                  <th className="py-2 pr-3">Engine</th>
                  <th className="py-2">Guarantee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Inherent, Credit, Penalty, Residual Score", "Deterministic TS", "Zero hallucination; 100% reproducible"],
                  ["Auto-Renewal cancel_by_date & Spend at Risk", "Deterministic UTC Math", "Exact day countdowns across timezones"],
                  ["Duplicate BIN / Root Domain Guard", "Normalized Server Match", "Blocks shadow supplier duplicates"],
                  ["HITL Lock & RBAC Enforcement", "Hard Policy Gate", "Agents are READ-ONLY; cannot self-approve"],
                  ["Banglish / Questionnaire Evidence Parsing", "AI + Rule Matcher", "Maps free text to canonical TPRM-XX IDs"],
                  ["Executive Summary Drafting (<35 words)", "Optional LLM Adapter", "8s timeout → instant Deterministic Mode fallback"],
                ].map(([t, e, g]) => (
                  <tr key={t}>
                    <td className="py-2 pr-3 font-medium text-slate-900">{t}</td>
                    <td className="py-2 pr-3 font-mono text-[11px] text-indigo-700 font-semibold">
                      {e}
                    </td>
                    <td className="py-2 text-slate-600">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fallback State Machine */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Zero-Downtime Fallback State Machine
          </h2>
          <div className="mt-3 space-y-2.5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="font-bold text-slate-900">State 1: Guardrail Inspection</div>
              <p className="mt-1 text-slate-600">
                If prompt-injection regex matches → short-circuit immediately → preserve
                deterministic score → emit <code>SECURITY_INJECTION_BLOCKED</code> to{" "}
                <code>/audit</code>.
              </p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
              <div className="font-bold text-indigo-900">
                State 2: Optional LLM Enrichment (1,200 Token Cap / 8s Timeout)
              </div>
              <p className="mt-1 text-indigo-800">
                If <code>process.env.LLM_API_KEY</code> is set, calls model for narrative summary
                only. Output is validated against Zod schema &amp; verified rule ID whitelist.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="font-bold text-emerald-900">
                State 3: Guaranteed HTTP 200 Deterministic Mode Fallback
              </div>
              <p className="mt-1 text-emerald-800">
                If key is absent, rate-limited, or times out (&gt;8s), seamlessly returns exact
                rule-cited deterministic output with <strong>Deterministic Mode</strong> badge and
                HTTP 200.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

