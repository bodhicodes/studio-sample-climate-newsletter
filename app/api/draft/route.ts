import { NextResponse } from "next/server";
import { canPublish } from "@/lib/auth";
import { validateIssue } from "@/lib/issues";
import { draftIntro } from "@/lib/model";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!canPublish(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (Number(request.headers.get("content-length") || 0) > 100_000) return NextResponse.json({ error: "Request is too large" }, { status: 413 });
  let value: unknown;
  try { value = await request.json(); } catch { return NextResponse.json({ error: "Send JSON" }, { status: 400 }); }
  if (!validateIssue(value)) return NextResponse.json({ error: "Provide complete, source-checked issue data" }, { status: 400 });
  try {
    return NextResponse.json(await draftIntro(value.reports));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Could not draft" }, { status: 502 });
  }
}
