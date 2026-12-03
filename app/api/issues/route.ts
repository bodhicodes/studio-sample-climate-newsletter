import { NextResponse } from "next/server";
import { canPublish } from "@/lib/auth";
import { listIssues, publishIssue, validateIssue } from "@/lib/issues";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const issues = await listIssues();
    return NextResponse.json(issues, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Could not load issues" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!canPublish(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (Number(request.headers.get("content-length") || 0) > 100_000) return NextResponse.json({ error: "Issue is too large" }, { status: 413 });
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    return NextResponse.json({ error: "Send an issue as JSON" }, { status: 400 });
  }
  if (!validateIssue(value)) return NextResponse.json({ error: "Issue is missing a required field or source" }, { status: 400 });
  try {
    await publishIssue(value);
    return NextResponse.json({ slug: value.slug, url: `/issues/${value.slug}` }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("already exists")) return NextResponse.json({ error: error.message }, { status: 409 });
    return NextResponse.json({ error: "Could not publish issue. Check storage setup." }, { status: 500 });
  }
}
