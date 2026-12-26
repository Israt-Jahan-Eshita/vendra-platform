"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  RotateCcw,
  Save,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";
import { useVendra } from "@/context/VendraContext";
import { RuleChip, VendorStatusBadge } from "@/components/RiskBadges";

export default function AdminPage() {
  const { state, setRole, toggleRule, updateHitlThreshold, resetDemoState } = useVendra();
  const [draftThreshold, setDraftThreshold] = useState<number>(state.hitlThreshold);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const isAdmin = state.role === "demo-admin";
  const activeCount = state.rules.filter((r) => r.active).length;

  const handleToggleRule = (ruleId: string) => {
    const res = toggleRule(ruleId);
    if (!res.ok) {
      setBanner({ type: "error", text: res.error ?? "Permission denied" });
    } else {
      setBanner({
        type: "success",
        text: `Updated ${ruleId} status and logged before/after diff to /audit.`,
      });
    }
  };

  const handleSaveThreshold = () => {
    const res = updateHitlThreshold(draftThreshold);
    if (!res.ok) {
      setBanner({ type: "error", text: res.error ?? "Permission denied" });
    } else {
      setBanner({
        type: "success",
        text: `Saved Critical HITL Threshold (${draftThreshold}) globally and logged diff to /audit.`,
      });
    }
  };

  const handleReset = () => {
    resetDemoState();
    setDraftThreshold(70);
    setBanner({
      type: "success",
      text: "Reset Demo State complete — restored all 12 synthetic vendors, 12 TPRM rules, and threshold=70.",
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Live Admin TPRM Playbook Controls (F9)
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              TPRM-01..TPRM-12 Playbook &amp; HITL Gate Controls
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Changes immediately propagate across risk scoring, contract scanning, and approvals
              with before/after diffs logged to{" "}
              <Link href="/audit" className="font-semibold text-indigo-600 underline">
                /audit
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setRole("demo-admin");
                  setBanner({
                    type: "success",
                    text: "Switched to CISO / Risk Admin (Demo Admin) — full playbook editing unlocked.",
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                <ShieldAlert className="h-4 w-4" />
                Switch to Demo Admin
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Demo State
            </button>
          </div>
        </div>

        {!isAdmin && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
            <strong>RBAC Read-Only Notice:</strong> You are currently signed in as{" "}
            <strong>Procurement Analyst (Demo User)</strong>. Global rule toggles and HITL
            threshold edits require <strong>CISO / Risk Admin (Demo Admin)</strong>.
          </div>
        )}

        {banner && (
          <div
            className={`mt-4 flex items-center justify-between rounded-xl border p-3 text-xs font-semibold ${
              banner.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            <span>{banner.text}</span>
            <Link href="/audit" className="underline">
              Verify in /audit →
            </Link>
          </div>
        )}
      </div>

      {/* Threshold Slider & Approval Queue Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="h-4 w-4 text-indigo-600" />
              Critical HITL Approval Threshold Slider (50–90)
            </h2>
            <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-sm font-bold text-indigo-700">
              &gt;= {draftThreshold}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Vendors with Residual Risk Score at or above this threshold lock into{" "}
            <code>PENDING_APPROVAL</code> until explicit CISO approval. Active global value:{" "}
            <strong>{state.hitlThreshold}</strong>.
          </p>

          <div className="mt-4">
            <input
              type="range"
              min={50}
              max={90}
              step={1}
              value={draftThreshold}
              onChange={(e) => setDraftThreshold(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-500">
              <span>50 (Strict)</span>
              <span>70 (Default High/Critical)</span>
              <span>90 (Critical Only)</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveThreshold}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Save className="h-4 w-4" />
            Save
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Approval Queue Summary</h2>
            <Link
              href="/app?tab=approvals"
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              Open Approval Gate →
            </Link>
          </div>
          <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
            {state.vendors
              .filter((v) => v.status !== "APPROVED")
              .slice(0, 6)
              .map((v) => (
                <div
                  key={v.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900">
                      {v.id} {v.name}
                    </span>
                    <span className="ml-2 text-slate-500">{v.category}</span>
                  </div>
                  <VendorStatusBadge status={v.status} />
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* 12 Canonical TPRM Rules Toggle Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Canonical TPRM Playbook Rules ({activeCount}/{state.rules.length} Active)
            </h2>
            <p className="text-xs text-slate-500">
              Toggle any rule to control live AI citations across assessments and contract scans.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {state.rules.map((rule) => (
            <div
              key={rule.rule_id}
              className={`rounded-xl border p-4 transition-colors ${
                rule.active
                  ? "border-slate-200 bg-white"
                  : "border-slate-200 bg-slate-100/70 opacity-75"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <RuleChip ruleId={rule.rule_id} />
                    <span className="text-xs font-bold text-slate-900">{rule.title}</span>
                  </div>
                  <div className="mt-1 text-[11px] font-medium text-indigo-700">
                    {rule.framework} · {rule.category} · Severity: {rule.severity}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">{rule.remediation_action}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleRule(rule.rule_id)}
                  className={`shrink-0 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    rule.active
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  {rule.active ? (
                    <>
                      <ToggleRight className="h-4 w-4" />
                      Active
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="h-4 w-4" />
                      Disabled
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

