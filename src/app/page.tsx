import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import { LAUNCH_ONE_LINER, LAUNCH_POST_COPY } from "@/lib/featuresData";
import { CopyLaunchPostButton, ProjectionBadge, SyntheticBadge } from "@/components/RiskBadges";
import { GuidedTourButton } from "@/components/GuidedTourModal";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-white via-indigo-50/40 to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Vendor Risk &amp; Procurement Intelligence Platform
                </span>
                <SyntheticBadge />
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight">
                Assess, score, and govern every vendor in{" "}
                <span className="text-indigo-600">3 days instead of 22.</span>
              </h1>

              <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
                {LAUNCH_ONE_LINER} Built for Procurement &amp; TPRM Leads at Dhaka&apos;s IT
                exporters, private commercial banks, and RMG buying houses—ready for global scale.
              </p>

              {/* Zero-Login 1-Click CTAs */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors"
                >
                  Open App
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/demo-user"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <UserCheck className="h-4 w-4 text-indigo-600" />
                  Demo User
                </Link>
                <Link
                  href="/demo-admin"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  Demo Admin
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  Features (F1–F10)
                </Link>
                <GuidedTourButton />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Zero login wall
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Deterministic 0–100 server scoring
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  English + Banglish evidence parsing
                </span>
              </div>
            </div>

            {/* Live KPI Impact Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-sm font-bold text-slate-900">
                    Quantified Practitioner Impact
                  </span>
                  <ProjectionBadge />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5">
                    <div className="text-[11px] font-semibold uppercase text-indigo-700">
                      Onboarding Cycle
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-indigo-700">3 days</span>
                      <span className="text-xs line-through text-slate-400">22d</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-600">86% faster intake</div>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5">
                    <div className="text-[11px] font-semibold uppercase text-emerald-700">
                      Missed Renewals
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-emerald-700">&lt;1%</span>
                      <span className="text-xs line-through text-slate-400">14%</span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-600">
                      Saves ~US$42k/yr (150 vendors)
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-3.5">
                    <div className="text-[11px] font-semibold uppercase text-amber-800">
                      Rule Auditability
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-amber-800">100%</div>
                    <div className="mt-0.5 text-[11px] text-slate-600">
                      TPRM-01..TPRM-12 citations
                    </div>
                  </div>

                  <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-3.5">
                    <div className="text-[11px] font-semibold uppercase text-rose-800">
                      4th-Party Guard
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-rose-800">&gt;35%</div>
                    <div className="mt-0.5 text-[11px] text-slate-600">
                      AWS Singapore alert active
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
                  <div className="font-bold text-slate-900">
                    Worked Verification: VND-002 ApexPay Gateway
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-slate-600">
                    Inherent(89) - Credit(10) + Penalty(30) ={" "}
                    <strong className="text-rose-700">100 Critical</strong> → Renew Cert + Clear
                    Notice = <strong className="text-orange-700">76 High</strong> → Add Liability
                    Cap = <strong className="text-amber-700">54 Medium</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Zap,
              title: "Banglish & SIG Lite Parsing",
              desc: "Flags informal deferred notes ('kono SOC2 nai, next month ashbe') as MISSING_EVIDENCE (TPRM-12) instead of false compliance.",
              href: "/app?tab=assessments",
            },
            {
              icon: FileSearch,
              title: "Contract Clause Intelligence",
              desc: "Extracts uncapped liability (+12), missing <=72h breach SLAs, and unilateral subprocessor changes in seconds.",
              href: "/app?tab=contracts",
            },
            {
              icon: CalendarClock,
              title: "Auto-Renewal Trap Shield",
              desc: "Computes exact cancel_by_date countdowns and monitors >35% 4th-party subprocessor concentration (TPRM-06).",
              href: "/app?tab=renewals",
            },
            {
              icon: Lock,
              title: "HITL & Prompt-Injection Defense",
              desc: "Locks Critical/expired/uncapped vendors into mandatory CISO approval and blocks prompt overrides into /audit.",
              href: "/app?tab=approvals",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.title}
                href={c.href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">{c.title}</h3>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{c.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Embedded Launch & Marketing Kit Preview */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <ShieldCheck className="h-4 w-4" />
                Launch &amp; First-100-Customers Kit
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900">
                Copy-Ready LinkedIn / Product Hunt Launch Post
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyLaunchPostButton />
              <Link
                href="/pitchdeck"
                className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Full US$100M Pitch Deck →
              </Link>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs text-slate-700 leading-relaxed lg:col-span-7">
              {LAUNCH_POST_COPY}
            </pre>
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold uppercase text-slate-500">
                  3 Core Acquisition Channels (Launch Plan)
                </div>
                <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs text-slate-700">
                  <li>BASIS &amp; BGMEA Dhaka procurement &amp; TPRM executive workshops</li>
                  <li>Weekly LinkedIn &ldquo;Auto-Renewal &amp; Liability Trap&rdquo; teardowns</li>
                  <li>Co-sell partnerships with ISO 27001 &amp; SOC 2 audit firms</li>
                </ol>
              </div>
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                <div className="text-xs font-bold uppercase text-indigo-700">
                  30-60-90 Day First-100-Customers Loop
                </div>
                <p className="mt-1.5 text-xs text-indigo-950 leading-relaxed">
                  Offer a free <strong>10-Vendor Renewal &amp; Risk Diagnostic</strong> → convert
                  into a 14-day pilot → trigger the viral{" "}
                  <strong>Verified Vendor Trust Passport</strong> loop inviting every assessed
                  supplier to claim a reusable compliance profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

