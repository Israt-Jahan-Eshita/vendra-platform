"use client";

import React, { useState } from "react";
import { Database, Globe2, HardDrive, Search, Table2 } from "lucide-react";
import { useVendra } from "@/context/VendraContext";
import { DB_SCHEMA_TABLES } from "@/lib/featuresData";
import { computeVendorRisk } from "@/lib/riskEngine";
import { RiskTierBadge, SyntheticBadge, VendorStatusBadge } from "@/components/RiskBadges";

export default function DataPage() {
  const { state } = useVendra();
  const [query, setQuery] = useState("");
  const contractMap = new Map(state.contracts.map((c) => [c.vendor_id, c]));

  const filteredVendors = state.vendors.filter(
    (v) =>
      v.name.toLowerCase().includes(query.toLowerCase()) ||
      v.id.toLowerCase().includes(query.toLowerCase()) ||
      v.country.toLowerCase().includes(query.toLowerCase()) ||
      v.primary_subprocessor.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
            <Database className="h-3.5 w-3.5" />
            Data Architecture, 9-Table Schema &amp; Residency
          </span>
          <SyntheticBadge />
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Vendra Data Model, Synthetic Vendor Inspector &amp; Lineage
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Zero-DB runtime ships pre-seeded synthetic records in browser <code>sessionStorage</code>{" "}
          with a drop-in PostgreSQL / Supabase DDL at <code>supabase/schema.sql</code> activated via{" "}
          <code>process.env.DATABASE_URL</code>.
        </p>
      </div>

      {/* 9-Table Schema Explorer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Table2 className="h-4 w-4 text-indigo-600" />
            9-Table Production Schema (supabase/schema.sql)
          </h2>
          <span className="font-mono text-xs font-semibold text-slate-500">PostgreSQL 16</span>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DB_SCHEMA_TABLES.map((t, i) => (
            <div key={t.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-indigo-700">
                  {i + 1}. {t.name}
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  {t.columns.length} cols
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{t.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-1">
                {t.columns.map((c) => (
                  <span
                    key={c}
                    className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-700"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 12 Synthetic Vendor Inspector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Synthetic Sample Data Inspector ({filteredVendors.length} Vendors)
            </h2>
            <p className="text-xs text-slate-500">
              Every record is synthetic and contains zero real personal data or live customer
              credentials.
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter vendor, country, host..."
              className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-1.5 text-xs"
            />
          </div>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-3">ID / Name</th>
                <th className="py-2 pr-3">Country / Category</th>
                <th className="py-2 pr-3">Cert &amp; Expiry</th>
                <th className="py-2 pr-3">Controls (DPA / Cap / MFA)</th>
                <th className="py-2 pr-3">Subprocessor</th>
                <th className="py-2 pr-3">Score</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredVendors.map((v) => {
                const rb = computeVendorRisk(v, {
                  contract: contractMap.get(v.id),
                  hitlThreshold: state.hitlThreshold,
                });
                return (
                  <tr key={v.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pr-3">
                      <div className="font-bold text-slate-900">
                        {v.id} {v.name}
                      </div>
                      <div className="font-mono text-[10px] text-slate-500">
                        {v.tax_bin} · {v.data_label}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-700">
                      <div>{v.country}</div>
                      <div className="text-[11px] text-slate-500">{v.category}</div>
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px]">
                      <div>{v.cert_type}</div>
                      <div className={rb.is_cert_expired ? "text-rose-700 font-bold" : "text-slate-500"}>
                        {v.cert_expiry ?? "N/A"} {rb.is_cert_expired ? "(EXPIRED)" : ""}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px]">
                      {v.has_dpa_72h ? "DPA✓" : "DPA✗"} · {v.has_liability_cap ? "Cap✓" : "Uncapped✗"}{" "}
                      · {v.has_encryption_mfa ? "MFA✓" : "MFA✗"}
                    </td>
                    <td className="py-2.5 pr-3 text-slate-700">{v.primary_subprocessor}</td>
                    <td className="py-2.5 pr-3">
                      <RiskTierBadge tier={rb.risk_tier} score={rb.residual_score} />
                    </td>
                    <td className="py-2.5">
                      <VendorStatusBadge status={v.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lineage, Retention & Residency */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <HardDrive className="h-4 w-4 text-indigo-600" />
            Data Lineage &amp; Retention Policy
          </h2>
          <ul className="mt-3 space-y-2 text-xs text-slate-700 list-disc pl-4">
            <li>
              <strong>Intake → Guardrail → Deterministic Scoring → Audit:</strong> Untrusted vendor
              questionnaire text passes through PII redaction &amp; injection blocking before
              matched TPRM rules are retrieved.
            </li>
            <li>
              <strong>Session Memory (Demo):</strong> Stored client-side in{" "}
              <code>sessionStorage</code> with 1-click <strong>Reset Demo State</strong> (24h prod
              session TTL).
            </li>
            <li>
              <strong>Production Retention:</strong> 90-day hot audit log retention with encrypted
              365-day compliance archive; zero ingestion of real PII, passwords, or API keys.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-indigo-600" />
            Data Sovereignty &amp; Regional Pinning
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {[
              { region: "Bangladesh (Primary Launch)", pin: "Dhaka Tier-III / BB ICT v4.0" },
              { region: "United Kingdom", pin: "eu-west-2 (London) · UK GDPR + FCA" },
              { region: "Singapore", pin: "ap-southeast-1 (Singapore) · MAS TRM" },
              { region: "United States", pin: "us-east-1 (Virginia) · SOC 2 + CCPA" },
            ].map((r) => (
              <div key={r.region} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="font-bold text-slate-900">{r.region}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-600">{r.pin}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

