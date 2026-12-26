"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, X, ArrowRight, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    step: 1,
    title: "1. Intake & Duplicate BIN Guard (F1)",
    body: "Onboard new vendors with 5 inherent risk factors. Duplicate Tax BIN or root domain entries are blocked cleanly before creating shadow vendor records.",
    href: "/app?tab=intake",
    cta: "Try Vendor Intake",
  },
  {
    step: 2,
    title: "2. Banglish AI Parsing & What-If Simulator (F2, F4, F7)",
    body: "Assess DhakaCloud's Banglish note ('kono SOC2 nai, next month ashbe'), toggle remediation controls live on ApexPay (100 → 76 → 54), or test the Prompt-Injection Guardrail.",
    href: "/app?tab=assessments",
    cta: "Try Assessments",
  },
  {
    step: 3,
    title: "3. Contract Traps, HITL Gate & Concentration (F3, F5, F6)",
    body: "Scan uncapped liability & 18-day cancel_by_date renewal traps, approve/reject Critical vendors in the CISO gate, and inspect >35% AWS Singapore concentration.",
    href: "/app?tab=renewals",
    cta: "View Renewal & Concentration",
  },
  {
    step: 4,
    title: "4. 10-Case AI Self-Eval & Governance (F8–F10)",
    body: "Switch between Demo User & Demo Admin with zero login wall, tune TPRM-01..12 rules in /admin, and run the live 10/10 AI Eval Suite at /audit.",
    href: "/audit",
    cta: "Run 10-Case Eval Suite",
  },
];

export function GuidedTourButton() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIdx(0);
          setOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
      >
        <Compass className="h-4 w-4" />
        Guided Tour (4 Steps)
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-600" />
                <span className="text-sm font-bold text-slate-900">
                  Vendra Quick Guided Tour ({idx + 1}/{STEPS.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Skip guided tour"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-5">
              <h3 className="text-lg font-bold text-slate-900">{STEPS[idx].title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{STEPS[idx].body}</p>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-xs font-medium text-slate-500 hover:text-slate-800"
              >
                Skip Tour
              </button>

              <div className="flex items-center gap-2">
                <Link
                  href={STEPS[idx].href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  {STEPS[idx].cta}
                </Link>
                {idx < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Finish Tour
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

