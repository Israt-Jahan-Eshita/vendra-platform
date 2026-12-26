"use client";

import React from "react";
import { Globe2, Rocket, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LAUNCH_ONE_LINER,
  LAUNCH_POST_COPY,
  REVENUE_PROJECTIONS_5Y,
} from "@/lib/featuresData";
import { CopyLaunchPostButton, ProjectionBadge } from "@/components/RiskBadges";

export default function PitchDeckPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
            <TrendingUp className="h-3.5 w-3.5" />
            Business Model &amp; 5-Year Path to US$100M ARR
          </span>
          <ProjectionBadge />
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          Vendra Investor Pitch Deck — Local Dhaka Beachhead to US$100M Global Scale
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          All pricing, margin, customer volume, and 5-year revenue figures below are clearly
          labelled <strong>Projection</strong>.
        </p>
      </div>

      {/* Pricing & Unit Economics */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            tier: "Growth Buyers",
            scope: "Up to 100 vendors",
            price: "US$6,000/yr",
            cost: "US$900/yr",
            margin: "85.0% Gross Margin",
          },
          {
            tier: "Enterprise Buyers",
            scope: "Unlimited vendors + API + Custom Rules",
            price: "US$36,000/yr",
            cost: "US$4,500/yr",
            margin: "87.5% Gross Margin",
          },
          {
            tier: "Verified Vendor Trust Passports",
            scope: "Reusable supplier compliance profiles",
            price: "US$400/yr",
            cost: "US$40/yr",
            margin: "90.0% Gross Margin",
          },
        ].map((p) => (
          <div key={p.tier} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">{p.tier}</span>
              <ProjectionBadge />
            </div>
            <div className="mt-1 text-xs text-slate-500">{p.scope}</div>
            <div className="mt-3 text-2xl font-extrabold text-indigo-700">{p.price}</div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
              <span className="text-slate-600">Cost to serve: {p.cost}</span>
              <span className="font-bold text-emerald-700">{p.margin}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 5-Year US$100M Revenue Chart + Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              5-Year US$100.00M ARR Trajectory (Stacked by Revenue Stream)
            </h2>
            <p className="text-xs text-slate-500">
              Projection: Year 1 US$0.60M → Year 2 US$4.10M → Year 3 US$18.00M → Year 4 US$50.00M →
              Year 5 US$100.00M
            </p>
          </div>
          <ProjectionBadge />
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={REVENUE_PROJECTIONS_5Y}
              margin={{ top: 10, right: 16, left: 0, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#475569" }} />
              <YAxis tickFormatter={(v) => `$${v}M`} tick={{ fontSize: 11, fill: "#475569" }} />
              <Tooltip formatter={(val: number) => [`US$${val.toFixed(2)}M (Projection)`, ""]} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar
                dataKey="growthRevM"
                name="Growth Buyers ($6k/yr)"
                stackId="a"
                fill="#4f46e5"
              />
              <Bar
                dataKey="enterpriseRevM"
                name="Enterprise Buyers ($36k/yr)"
                stackId="a"
                fill="#0ea5e9"
              />
              <Bar
                dataKey="passportRevM"
                name="Vendor Trust Passports ($400/yr)"
                stackId="a"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-3">Year &amp; Footprint</th>
                <th className="py-2 pr-3">Growth ($6k/yr)</th>
                <th className="py-2 pr-3">Enterprise ($36k/yr)</th>
                <th className="py-2 pr-3">Passports ($400/yr)</th>
                <th className="py-2 pr-3">Total ARR (Projection)</th>
                <th className="py-2">Label</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {REVENUE_PROJECTIONS_5Y.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-3 font-bold text-slate-900">{row.year}</td>
                  <td className="py-2.5 pr-3 font-mono text-slate-700">
                    {row.growthCount.toLocaleString()} (US${row.growthRevM.toFixed(2)}M)
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-slate-700">
                    {row.enterpriseCount.toLocaleString()} (US${row.enterpriseRevM.toFixed(2)}M)
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-slate-700">
                    {row.passportCount.toLocaleString()} (US${row.passportRevM.toFixed(2)}M)
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-extrabold text-indigo-700">
                    US${row.totalRevM.toFixed(2)}M
                  </td>
                  <td className="py-2.5">
                    <ProjectionBadge />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Local -> National -> Global Expansion Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-indigo-600" />
            Local → National → Global Expansion Plan
          </h2>
          <ProjectionBadge />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-3">Phase / Market</th>
                <th className="py-2 pr-3">Target Segment</th>
                <th className="py-2 pr-3">Language &amp; Currency</th>
                <th className="py-2 pr-3">Regulatory Playbook</th>
                <th className="py-2">Residency &amp; Billing</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-3 font-bold text-slate-900">1. Local (Dhaka)</td>
                <td className="py-3 pr-3">First 60 buyers (IT exporters, banks, RMG buying houses)</td>
                <td className="py-3 pr-3">Bangla/Banglish parsing + English UI · BDT / USD</td>
                <td className="py-3 pr-3">Bangladesh Bank ICT Security Guideline v4.0</td>
                <td className="py-3">Primary Bangladesh storage · Lightweight mobile UI</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-bold text-slate-900">
                  2. National (All 8 Divisions of Bangladesh)
                </td>
                <td className="py-3 pr-3">Chattogram EPZ/port logistics, Sylhet, Khulna, Rajshahi</td>
                <td className="py-3 pr-3">Bangla/Banglish + English · BDT / USD</td>
                <td className="py-3 pr-3">RJSC/BIN checks + Bangladesh Personal Data Protection Ordinance</td>
                <td className="py-3">SSLCommerz / BEFTN / bKash Merchant billing</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-bold text-indigo-700">3a. Global — United Kingdom</td>
                <td className="py-3 pr-3">FinTech, regulated financial services &amp; mid-market SaaS</td>
                <td className="py-3 pr-3">English · GBP £</td>
                <td className="py-3 pr-3">UK GDPR + FCA PS21/3 Operational Resilience</td>
                <td className="py-3 font-mono">eu-west-2 (London)</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-bold text-indigo-700">3b. Global — Singapore</td>
                <td className="py-3 pr-3">APAC treasury hubs, regional banks &amp; payment gateways</td>
                <td className="py-3 pr-3">English · SGD S$</td>
                <td className="py-3 pr-3">MAS TRM Guidelines + PDPA</td>
                <td className="py-3 font-mono">ap-southeast-1 (Singapore)</td>
              </tr>
              <tr>
                <td className="py-3 pr-3 font-bold text-indigo-700">3c. Global — United States</td>
                <td className="py-3 pr-3">B2B SaaS, health-adjacent &amp; enterprise supply chains</td>
                <td className="py-3 pr-3">English · USD $</td>
                <td className="py-3 pr-3">SOC 2 Type II + CCPA/CPRA + OFAC Screening</td>
                <td className="py-3 font-mono">us-east-1 (Virginia)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Embedded Launch & First-100-Customers Kit */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Rocket className="h-5 w-5 text-indigo-600" />
              Launch &amp; First-100-Customers Playbook (30-60-90 Day Launch Plan)
            </h2>
            <p className="mt-1 text-xs italic text-slate-600">&ldquo;{LAUNCH_ONE_LINER}&rdquo;</p>
          </div>
          <CopyLaunchPostButton />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="font-bold text-indigo-700">Days 1–30: Dhaka Beachhead Diagnostic</div>
              <p className="mt-1 text-slate-600">
                Run free &ldquo;10-Vendor Renewal &amp; Risk Diagnostic&rdquo; via BASIS &amp; BGMEA
                workshops to uncover immediate missed auto-renewal traps and uncapped liabilities.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="font-bold text-indigo-700">Days 31–60: 14-Day Paid Pilot Conversion</div>
              <p className="mt-1 text-slate-600">
                Convert diagnostic leads into 14-day pilots backed by weekly LinkedIn TPRM teardowns
                and co-sell referrals from ISO 27001 / SOC 2 auditors.
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
              <div className="font-bold text-emerald-800">
                Days 61–90: Viral Vendor Trust Passport Loop
              </div>
              <p className="mt-1 text-emerald-900">
                Every assessed supplier is invited to claim a reusable Verified Vendor Trust
                Passport ($400/yr Projection), bringing their own buyers onto Vendra organically.
              </p>
            </div>
          </div>

          <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs text-slate-700 leading-relaxed lg:col-span-7">
            {LAUNCH_POST_COPY}
          </pre>
        </div>
      </div>
    </div>
  );
}

