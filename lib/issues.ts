import { promises as fs } from "node:fs";
import path from "node:path";
import { list, put } from "@vercel/blob";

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
const localDir = path.join(process.cwd(), ".local", "issues");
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

async function sampleIssues(): Promise<Issue[]> {
  const files = (await fs.readdir(archiveDir)).filter((name) => name.endsWith(".json"));
  const paths = [samplePath, ...files.map((name) => path.join(archiveDir, name))];
  const loaded = await Promise.all(paths.map(async (file) => JSON.parse(await fs.readFile(file, "utf8")) as unknown));
  if (!loaded.every(validateIssue)) throw new Error("A bundled sample issue is invalid");
  return loaded as Issue[];
}

async function savedIssues(): Promise<Issue[]> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const issues: Issue[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: "issues/", cursor, limit: 100 });
      const loaded = await Promise.all(page.blobs.filter((blob) => blob.pathname.endsWith(".json")).map(async (blob) => {
        const response = await fetch(blob.url, { cache: "no-store" });
        if (!response.ok) throw new Error("Could not read an issue from storage");
        return response.json() as Promise<unknown>;
      }));
      issues.push(...loaded.filter(validateIssue));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return issues;
  }

  try {
    const files = (await fs.readdir(localDir)).filter((name) => name.endsWith(".json"));
    const loaded = await Promise.all(files.map(async (name) => JSON.parse(await fs.readFile(path.join(localDir, name), "utf8")) as unknown));
    return loaded.filter(validateIssue);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

export async function listIssues(): Promise<Issue[]> {
  const samples = await sampleIssues();
  const saved = await savedIssues();
  const unique = new Map([...samples, ...saved].map((issue) => [issue.slug, issue]));
  return [...unique.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getIssue(slug: string): Promise<Issue | undefined> {
  return (await listIssues()).find((issue) => issue.slug === slug);
}

export async function publishIssue(issue: Issue): Promise<void> {
  if (await getIssue(issue.slug)) throw new Error("An issue with this slug already exists");
  const body = JSON.stringify(issue, null, 2);
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(`issues/${issue.slug}.json`, body, { access: "public", addRandomSuffix: false, contentType: "application/json" });
    return;
  }
  if (process.env.VERCEL) throw new Error("Connect a Vercel Blob store before publishing");
  await fs.mkdir(localDir, { recursive: true });
  await fs.writeFile(path.join(localDir, `${issue.slug}.json`), body, { flag: "wx" });
}
