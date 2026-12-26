import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const ALL_ROUTES = [
  { href: "/", label: "Home" },
  { href: "/app", label: "Workspace" },
  { href: "/features", label: "Features (F1–F10)" },
  { href: "/demo-user", label: "Demo User" },
  { href: "/demo-admin", label: "Demo Admin" },
  { href: "/admin", label: "Admin Playbook" },
  { href: "/data", label: "Data & Schema" },
  { href: "/security", label: "Security & AI" },
  { href: "/architecture", label: "Architecture" },
  { href: "/presentation", label: "Presentation" },
  { href: "/pitchdeck", label: "Pitch Deck" },
  { href: "/audit", label: "Audit & Eval" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white mt-12">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <span className="font-bold text-slate-900">Vendra</span>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 border border-amber-200">
                Synthetic Sample Data
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              AI Vendor Risk & Procurement Intelligence Platform engineered for Dhaka&apos;s IT
              exporters, commercial banks, and RMG buying houses—ready for global scale.
            </p>
            <p className="mt-2 text-[11px] text-slate-500">
              All pre-loaded vendor records are labelled <strong>Synthetic Sample Data</strong>; all
              revenue and financial forecasts are labelled <strong>Projection</strong>. Operational
              decision support, not legal advice.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-2 text-xs">
            {ALL_ROUTES.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

