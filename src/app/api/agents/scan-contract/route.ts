import { NextRequest, NextResponse } from "next/server";
import { runContractAndRiskAgent, ScanContractRequestSchema } from "@/lib/agents";
import { computeCancelByDate } from "@/lib/riskEngine";
import { Contract, Vendor } from "@/lib/types";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const body = await req.json();
    const parsed = ScanContractRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid contract scan payload",
          issues: parsed.error.issues,
          mode: "Deterministic Mode",
        },
        { status: 400 }
      );
    }

    const { vendor, contract, active_rule_ids, hitl_threshold } = parsed.data;
    const normalizedVendor: Vendor = {
      ...vendor,
      status: vendor.status ?? "PENDING_APPROVAL",
      consent_captured: vendor.consent_captured ?? true,
      data_label: "Synthetic Sample Data",
      created_at: vendor.created_at ?? new Date().toISOString(),
    };
    const normalizedContract: Contract = {
      ...contract,
      cancel_by_date:
        contract.cancel_by_date ??
        computeCancelByDate(contract.renewal_date, contract.notice_period_days),
    };

    const output = await runContractAndRiskAgent({
      vendor: normalizedVendor,
      contract: normalizedContract,
      activeRuleIds: active_rule_ids,
      hitlThreshold: hitl_threshold,
    });

    return NextResponse.json({
      ok: true,
      latency_ms: Math.max(1, Date.now() - start),
      ...output,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        mode: "Deterministic Mode",
        error: err instanceof Error ? err.message : "Failed to scan contract",
      },
      { status: 200 }
    );
  }
}

