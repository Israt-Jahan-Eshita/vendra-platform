import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight, ShieldCheck } from "lucide-react";
import { VERBATIM_FEATURES } from "@/lib/featuresData";

export default function FeaturesPage() {
  const builtCount = VERBATIM_FEATURES.filter((f) => f.status === "Built").length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Testable Feature Claims Registry
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Vendra Feature Verification Matrix (F1–F10)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Every capability below is publicly testable right now with zero login wall. Click{" "}
              <strong>Try Now</strong> on any row to verify end-to-end.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center">
            <div className="text-[11px] font-semibold uppercase text-emerald-700">Live Status</div>
            <div className="text-xl font-bold text-emerald-800">
              {builtCount}/{VERBATIM_FEATURES.length} Built
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Mobile Responsive Feature Cards / Table */}
      <div className="mt-6 space-y-3">
        {VERBATIM_FEATURES.map((f) => (
          <div
            key={f.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5 lg:max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-indigo-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                    {f.id}
                  </span>
                  <h2 className="text-base font-bold text-slate-900">{f.title}</h2>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      f.status === "Built"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-slate-100 text-slate-600 border border-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {f.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 pt-1 text-xs sm:grid-cols-3">
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <span className="font-bold uppercase text-[10px] text-slate-500 block">
                      Where
                    </span>
                    <code className="font-mono text-indigo-700 font-semibold">{f.where}</code>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <span className="font-bold uppercase text-[10px] text-slate-500 block">Do</span>
                    <span className="text-slate-700">{f.doAction}</span>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <span className="font-bold uppercase text-[10px] text-slate-500 block">
                      See
                    </span>
                    <span className="text-slate-700">{f.seeOutcome}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={f.href}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  Try Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

