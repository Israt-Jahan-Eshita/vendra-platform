"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  Menu,
  X,
  RotateCcw,
  UserCheck,
  ShieldAlert,
  ChevronDown,
} from "lucide-react";
import { useVendra } from "@/context/VendraContext";

const PRIMARY_LINKS = [
  { href: "/app", label: "Workspace" },
  { href: "/features", label: "Features (F1–F10)" },
  { href: "/admin", label: "Admin" },
  { href: "/audit", label: "Audit & Eval" },
];

const GOVERNANCE_LINKS = [
  { href: "/data", label: "Data & Schema" },
  { href: "/security", label: "Security & AI" },
  { href: "/architecture", label: "Architecture" },
  { href: "/presentation", label: "Presentation" },
  { href: "/pitchdeck", label: "Pitch Deck ($100M)" },
];

export function Navbar() {
  const pathname = usePathname();
  const { state, setRole, resetDemoState } = useVendra();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [govOpen, setGovOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm group-hover:bg-indigo-700 transition-colors">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-base font-bold tracking-tight text-slate-900">Vendra</span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-indigo-600">
                TPRM Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Primary Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Governance Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setGovOpen((o) => !o)}
                onBlur={() => setTimeout(() => setGovOpen(false), 180)}
                className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  GOVERNANCE_LINKS.some((g) => isActive(g.href))
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                Governance & Deck
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {govOpen && (
                <div className="absolute left-0 mt-1.5 w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
                  {GOVERNANCE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setGovOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? "bg-indigo-50 text-indigo-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs">
            <Link
              href="/demo-user"
              onClick={() => setRole("demo-user")}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                state.role === "demo-user"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="Switch to Procurement Analyst (Demo User)"
            >
              <UserCheck className="h-3.5 w-3.5" />
              Demo User
            </Link>
            <Link
              href="/demo-admin"
              onClick={() => setRole("demo-admin")}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 font-medium transition-colors ${
                state.role === "demo-admin"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="Switch to CISO / Risk Admin (Demo Admin)"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Demo Admin
            </Link>
          </div>

          <button
            type="button"
            onClick={resetDemoState}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            title="Reset all session demo changes back to clean synthetic seed data"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
            {state.role === "demo-admin" ? "CISO Admin" : "Analyst"}
          </span>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5 pb-3 border-b border-slate-100">
            {[...PRIMARY_LINKS, ...GOVERNANCE_LINKS].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link
              href="/demo-user"
              onClick={() => {
                setRole("demo-user");
                setMobileOpen(false);
              }}
              className={`flex-1 text-center rounded-lg px-3 py-2 text-xs font-semibold ${
                state.role === "demo-user"
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 text-slate-700"
              }`}
            >
              Demo User
            </Link>
            <Link
              href="/demo-admin"
              onClick={() => {
                setRole("demo-admin");
                setMobileOpen(false);
              }}
              className={`flex-1 text-center rounded-lg px-3 py-2 text-xs font-semibold ${
                state.role === "demo-admin"
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 text-slate-700"
              }`}
            >
              Demo Admin
            </Link>
            <button
              type="button"
              onClick={() => {
                resetDemoState();
                setMobileOpen(false);
              }}
              className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

