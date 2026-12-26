import React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Clock, Presentation, ShieldAlert } from "lucide-react";
import { ProjectionBadge, SyntheticBadge } from "@/components/RiskBadges";

export default function PresentationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-indigo-900 to-slate-900 p-8 text-white shadow-md">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-200">
            <Presentation className="h-3.5 w-3.5" />
            Executive Walkthrough
          </span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
            Dhaka Launch → Global Scale
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Vendra: AI Vendor Risk &amp; Procurement Intelligence
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-indigo-100 sm:text-base">
          Unifying vendor onboarding, English &amp; Banglish compliance evidence review, contract
          clause scanning, deterministic risk scoring, renewal trap defense, and CISO approvals.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-900 hover:bg-indigo-50"
          >
            Launch Live Workspace <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/pitchdeck"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
          >
            View US$100M Pitch Deck
          </Link>
        </div>
      </div>

      {/* Slide 1: Quantified Pain & Before/After Impact */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-600" />
              1. The Problem (Dhaka Mid-Market Buyers)
            </h2>
            <ProjectionBadge />
          </div>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            Procurement &amp; TPRM Leads at IT export companies, private commercial banks, and RMG
            buying houses manage <strong>80–350 SaaS, cloud, payment &amp; outsourcing vendors</strong>{" "}
            using manual spreadsheets and email threads:
          </p>
          <ul className="mt-3 space-y-2 text-xs text-slate-700 list-disc pl-4">
            <li>
              <strong>22 business days</strong> average vendor onboarding &amp; SOC 2 / ISO 27001 /
              DPA chasing.
            </li>
            <li>
              <strong>14% of contracts</strong> miss 30/60/90-day auto-renewal notice windows—leaking{" "}
              <strong>US$42,000/year</strong> per 150-vendor firm.
            </li>
            <li>
              Uncapped liability clauses, expired certificates, and &gt;35% AWS Singapore
              subprocessor concentration go undetected until an audit or outage.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-600" />
              2. Before vs. After Vendra Impact
            </h2>
            <ProjectionBadge />
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="min-w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="py-2 pr-3">Metric</th>
                  <th className="py-2 pr-3">Before (Spreadsheets)</th>
                  <th className="py-2">After Vendra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Vendor Onboarding Time</td>
                  <td className="py-2.5 pr-3 text-rose-700">22 business days</td>
                  <td className="py-2.5 font-bold text-emerald-700">3 business days</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Missed Auto-Renewals</td>
                  <td className="py-2.5 pr-3 text-rose-700">14% (~US$42k/yr leaked)</td>
                  <td className="py-2.5 font-bold text-emerald-700">&lt;1% (Automated cutoffs)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">High/Critical Auditability</td>
                  <td className="py-2.5 pr-3 text-rose-700">Ad-hoc email threads</td>
                  <td className="py-2.5 font-bold text-emerald-700">100% TPRM-XX rule-cited</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Banglish Vendor Proof</td>
                  <td className="py-2.5 pr-3 text-rose-700">Informal &ldquo;next month&rdquo; pass</td>
                  <td className="py-2.5 font-bold text-emerald-700">Escalated MISSING_EVIDENCE</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Slide 3: 6-Step Practitioner Workflow */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4">
          3. End-to-End 6-Step Practitioner Workflow
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Step 1: Intake & Tiering", "Collect BIN, domain, spend, 5 risk factors, subprocessor; block duplicate BIN/domain."],
            ["Step 2: Questionnaire Review", "Parse English & mixed Banglish notes against TPRM-01..TPRM-12 rules."],
            ["Step 3: Contract Clause Scan", "Extract uncapped liability, missing <=72h breach SLA, unilateral subprocessor changes, notice traps."],
            ["Step 4: Deterministic Scoring", "Server computes Inherent (0-100), Credit (0-45), Penalty (0-30), Residual (0-100)."],
            ["Step 5: Mandatory HITL Gate", "Residual >=70, expired cert, or uncapped liability locks for CISO approval & audit logging."],
            ["Step 6: Renewal & 4th-Party", "Track cancel_by_date countdowns, spend at risk, and >35% AWS Singapore concentration."],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-indigo-700">{title}</div>
              <p className="mt-1 text-xs text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Slide 4: Exact Deterministic Formula & Worked Example */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-indigo-600" />
            4. Exact Deterministic Scoring Formula &amp; Worked Verification (VND-002)
          </h2>
          <SyntheticBadge />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs">
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono">
            <div>
              <strong>Inherent (0–100):</strong> round(0.30*Data + 0.25*Access + 0.20*Crit +
              0.15*Subproc + 0.10*Spend)
            </div>
            <div>
              <strong>Credit (0–45):</strong> Unexpired SOC2/ISO (15) + DPA &lt;=72h (10) +
              Mutual Cap (10) + AES-256/MFA (10)
            </div>
            <div>
              <strong>Penalty (0–30):</strong> min(30, Uncapped (+12) + Expired Cert (+12) +
              Renewal &lt;=30d (+8))
            </div>
            <div className="text-indigo-700 font-bold">
              Residual (0–100): clamp(round(Inherent - Credit + Penalty), 0, 100)
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2">
            <div className="font-bold text-indigo-950">
              Worked Verification: VND-002 ApexPay Gateway
            </div>
            <p className="text-indigo-900">
              Inputs: Data=95, Access=90, Crit=90, Sub=80, Spend=80 → <strong>Inherent = 89</strong>
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-rose-600" />
                <span>
                  <strong>Baseline:</strong> Credit=10 (MFA only), Penalty=min(30, 12+12+8)=30 →{" "}
                  <strong>Residual = 100 (Critical)</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-orange-600" />
                <span>
                  <strong>Renew SOC 2 + Clear Notice:</strong> Credit=25, Penalty=12 →{" "}
                  <strong>Residual = 76 (High)</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-600" />
                <span>
                  <strong>Add Mutual Liability Cap:</strong> Credit=35, Penalty=0 →{" "}
                  <strong>Residual = 54 (Medium)</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

