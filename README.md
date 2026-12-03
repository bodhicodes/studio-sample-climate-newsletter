# The Warming World Letter

A small Next.js and Tailwind study project for Terra Studio Week 7. Read the code on GitHub as a reference, then build your own version in your own folder. This sample is a global climate newsletter; your publication can cover any place, topic or audience. The colours, fonts and type sizes live in `theme.css`; the pages use the Tailwind classes those tokens create.

The home page presents the latest edition and three sample archive editions. Each issue reads as a newsletter letter with an opening note, a contents list, at least ten sourced reports and a signoff. Readers can filter reports by topic. This build publishes issues on the web; it does not send email or collect subscribers.

## Run it on your computer

1. Install Node.js 24.
2. In this folder, run `npm install` and then `npm run dev`.
3. Open `http://localhost:3000`. The sample issue works without a key.

The four sample issues draw from original sources checked on 3 December 2026. Their edition dates make the sample archive easy to explore; they do not represent a record of live publication on those dates. Open the source behind a report before using a claim in your own work.

## Add a key

Copy `.env.example` to `.env.local` and replace the example values. **Key** means the key from the model provider you choose. Set `MODEL_PROVIDER` to `openai` or `anthropic` and set `MODEL_NAME` to a model available to your account. The optional `/api/draft` endpoint uses this key on the server to draft only a title and opening note from reports you have already checked. The public site and publishing endpoint do not need a model key.

`PUBLISH_TOKEN` is a separate long random value that lets your scheduled task publish. Keep both values in `.env.local` on your computer and in Vercel's environment settings if deployed. Never paste either into a page, public prompt, commit or URL. The sample `.env.example` contains placeholders only.

## Publish a new issue

1. Research original sources and check each claim you plan to use. Record a source link and checked date for every report.
2. Copy `data/sample-issue.json` to a new JSON file. Give it a new `slug`, title, date, opening note, closing note and at least ten reports. A slug cannot be reused.
3. With the app running, use `node --env-file=.env.local scripts/publish.mjs your-issue.json`. The script prints the new page's address. A scheduled Claude task can run the same script after it has checked the reports.
4. Open the new issue and its source links. Correct the JSON before publishing if a source has changed.

The publish route is `POST /api/issues` with an `Authorization: Bearer <PUBLISH_TOKEN>` header. It refuses missing fields, fewer than ten reports, non-HTTPS source links and duplicate slugs. `GET /api/issues` returns published issues. A sample task brief is in `PUBLISHING.md`.

## Deploy

Create a Vercel project from your own repository. In the project's Storage tab, create a **public Blob store** and connect it to the project. Vercel sets `BLOB_READ_WRITE_TOKEN`. Add `PUBLISH_TOKEN` and, only if you use model drafting, the three `MODEL_*` values in Vercel's environment settings. Deploy again after changing environment values. Published issues are stored in Blob; while developing without Blob, new issues go into the ignored `.local/issues/` folder. The four sample issues stay in `data/` so a fresh copy of the project has something to show.

## What to change for your version

Change the audience and topic in `BRIEF.md`, the tokens in `theme.css`, the visual rules in `DESIGN.md`, the sample issues in `data/`, and the publication name in `app/`. The report format is in `lib/issues.ts`. Keep original source links and checked dates whatever topic you choose.
