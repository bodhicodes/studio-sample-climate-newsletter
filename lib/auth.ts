import { timingSafeEqual } from "node:crypto";

export function canPublish(request: Request): boolean {
  const secret = process.env.PUBLISH_TOKEN;
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!secret || secret === "paste-a-long-random-value-here" || !provided) return false;
  const a = Buffer.from(secret);
  const b = Buffer.from(provided);
  return a.length === b.length && timingSafeEqual(a, b);
}
