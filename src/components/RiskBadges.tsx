"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { RenewalStatus, RiskTier, VendorStatus } from "@/lib/types";
import { LAUNCH_POST_COPY } from "@/lib/featuresData";

export function RiskTierBadge({ tier, score }: { tier: RiskTier; score?: number }) {
  const styles: Record<RiskTier, string> = {
    Low: "bg-emerald-50 text-emerald-800 border-emerald-200",
    Medium: "bg-amber-50 text-amber-800 border-amber-200",
    High: "bg-orange-50 text-orange-800 border-orange-200",
    Critical: "bg-rose-50 text-rose-800 border-rose-200",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[tier]}`}
    >
      {tier}
      {score !== undefined && <span className="font-mono">({score})</span>}
    </span>
  );
}

export function VendorStatusBadge({ status }: { status: VendorStatus }) {
  const map: Record<VendorStatus, { label: string; cls: string }> = {
    APPROVED: {
      label: "Approved",
      cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    APPROVED_WITH_CONDITIONS: {
      label: "Approved w/ Conditions",
      cls: "bg-blue-50 text-blue-700 border-blue-200",
    },
    PENDING_APPROVAL: {
      label: "Pending HITL Approval",
      cls: "bg-amber-50 text-amber-800 border-amber-200",
    },
    REJECTED_BLOCKED: {
      label: "Rejected & Blocked",
      cls: "bg-rose-50 text-rose-800 border-rose-200",
    },
  };
  const cfg = map[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}

export function RenewalStatusBadge({ status, days }: { status: RenewalStatus; days: number }) {
  const map: Record<RenewalStatus, { label: string; cls: string }> = {
    MISSED_LOCKED: {
      label: `MISSED LOCKED (${days}d)`,
      cls: "bg-rose-100 text-rose-800 border-rose-300",
    },
    CRITICAL_WINDOW: {
      label: `CRITICAL WINDOW (${days}d)`,
      cls: "bg-orange-100 text-orange-800 border-orange-300",
    },
    UPCOMING: {
      label: `UPCOMING (${days}d)`,
      cls: "bg-amber-50 text-amber-800 border-amber-200",
    },
    SAFE: {
      label: `SAFE (${days}d)`,
      cls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
  };
  const cfg = map[status];
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-mono font-semibold ${cfg.cls}`}
    >
      {cfg.label}
    </span>
  );
}

export function SyntheticBadge() {
  return (
    <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
      Synthetic Sample Data
    </span>
  );
}

export function ProjectionBadge() {
  return (
    <span className="inline-flex items-center rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-700">
      Projection
    </span>
  );
}

export function RuleChip({ ruleId }: { ruleId: string }) {
  return (
    <span className="inline-flex items-center rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-700">
      {ruleId}
    </span>
  );
}

export function CopyLaunchPostButton({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LAUNCH_POST_COPY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-700 transition-colors ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" />
          Copied Launch Post!
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          Copy Launch Post
        </>
      )}
    </button>
  );
}

