import { promises as fs } from "node:fs";
import path from "node:path";

export type Report = {
  id: string;
  headline: string;
  category: string;
  region: string;
  sourceName: string;
  summary: string;
  detail: string;
  sourceUrl: string;
  checkedAt: string;
};

export type Issue = {
  slug: string;
  title: string;
  publishedAt: string;
  intro: string;
  closing: string;
  reports: Report[];
};

const samplePath = path.join(process.cwd(), "data", "sample-issue.json");
const archiveDir = path.join(process.cwd(), "data", "archive");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function short(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= limit;
}

function validDate(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

export function validateIssue(value: unknown): value is Issue {
  if (!value || typeof value !== "object") return false;
  const issue = value as Partial<Issue>;
  if (!short(issue.slug, 80) || !slugPattern.test(issue.slug)) return false;
  if (!short(issue.title, 140) || !validDate(issue.publishedAt)) return false;
  if (!short(issue.intro, 1600) || !short(issue.closing, 600) || !Array.isArray(issue.reports) || issue.reports.length < 10 || issue.reports.length > 30) return false;
  const ids = new Set<string>();
  for (const item of issue.reports) {
    if (!item || !short(item.id, 80) || !slugPattern.test(item.id) || ids.has(item.id)) return false;
    ids.add(item.id);
    if (!short(item.headline, 180) || !short(item.category, 80) || !short(item.region, 100) || !short(item.sourceName, 120)) return false;
    if (!short(item.summary, 800) || !short(item.detail, 1200)) return false;
    if (!validDate(item.checkedAt) || !short(item.sourceUrl, 500)) return false;
    try {
      if (new URL(item.sourceUrl).protocol !== "https:") return false;
    } catch {
      return false;
    }
  }
  return true;
}

// Every issue is a JSON file in data/: the first sample, plus one file per
// edition in data/archive. A new issue is a new file, saved and pushed; Vercel
// publishes it with the next deploy. An invalid file stops the build.
async function readIssues(): Promise<Issue[]> {
  const files = (await fs.readdir(archiveDir)).filter((name) => name.endsWith(".json"));
  const paths = [samplePath, ...files.map((name) => path.join(archiveDir, name))];
  const loaded = await Promise.all(paths.map(async (file) => [file, JSON.parse(await fs.readFile(file, "utf8")) as unknown] as const));
  const bad = loaded.find(([, issue]) => !validateIssue(issue));
  if (bad) throw new Error(`Invalid issue file: ${path.relative(process.cwd(), bad[0])}`);
  return loaded.map(([, issue]) => issue as Issue);
}

export async function listIssues(): Promise<Issue[]> {
  const unique = new Map((await readIssues()).map((issue) => [issue.slug, issue]));
  return [...unique.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getIssue(slug: string): Promise<Issue | undefined> {
  return (await listIssues()).find((issue) => issue.slug === slug);
}
