import { NextRequest, NextResponse } from "next/server";
import { AssessRequestSchema, runQuestionnaireIntakeAgent } from "@/lib/agents";
import { Vendor } from "@/lib/types";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const body = await req.json();
    const parsed = AssessRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid assessment payload",
          issues: parsed.error.issues,
          mode: "Deterministic Mode",
        },
        { status: 400 }
      );
    }

    const { vendor, questionnaire_notes, contract, active_rule_ids, hitl_threshold } = parsed.data;
    const normalizedVendor: Vendor = {
      ...vendor,
      status: vendor.status ?? "PENDING_APPROVAL",
      consent_captured: vendor.consent_captured ?? true,
      data_label: "Synthetic Sample Data",
      created_at: vendor.created_at ?? new Date().toISOString(),
    };

    const output = await runQuestionnaireIntakeAgent({
      vendor: normalizedVendor,
      questionnaireNotes: questionnaire_notes,
      contract,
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
        error: err instanceof Error ? err.message : "Failed to run assessment",
      },
      { status: 200 }
    );
  }
}

