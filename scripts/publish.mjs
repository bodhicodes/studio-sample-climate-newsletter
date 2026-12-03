import { readFile } from "node:fs/promises";

const [file, baseUrl = "http://localhost:3000"] = process.argv.slice(2);
if (!file) {
  console.error("Usage: node --env-file=.env.local scripts/publish.mjs <issue.json> [site-url]");
  process.exit(1);
}
if (!process.env.PUBLISH_TOKEN) {
  console.error("Set PUBLISH_TOKEN in .env.local first.");
  process.exit(1);
}
const issue = JSON.parse(await readFile(file, "utf8"));
const response = await fetch(new URL("/api/issues", baseUrl), {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.PUBLISH_TOKEN}` },
  body: JSON.stringify(issue),
});
const result = await response.json();
if (!response.ok) {
  console.error(result.error || `Publish failed (${response.status})`);
  process.exit(1);
}
console.log(new URL(result.url, baseUrl).toString());
