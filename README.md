# The Warming World Letter

A small Next.js and Tailwind study project for Terra Studio Week 7. Read the code on GitHub as a reference, then build your own version in your own folder. This sample is a global climate newsletter; your publication can cover any place, topic or audience. The colours, fonts and type sizes live in `theme.css`; the pages use the Tailwind classes those tokens create.

The home page presents the latest edition and three sample archive editions. Each issue reads as a newsletter letter with an opening note, a contents list, at least ten sourced reports and a signoff. Readers can filter reports by topic. This build publishes issues on the web; it does not send email or collect subscribers.

## Run it on your computer

1. Install Node.js 24.
2. In this folder, run `npm install` and then `npm run dev`.
3. Open `http://localhost:3000`.

The four sample issues draw from original sources checked on 3 December 2026. Their edition dates make the sample archive easy to explore; they do not represent a record of live publication on those dates. Open the source behind a report before using a claim in your own work.

## Publish a new issue

Each issue is one JSON file in `data/archive/`. A new issue is a new file, and pushing it to GitHub publishes it: Vercel rebuilds the site on every push. There is no database, storage service or publishing key.

1. Research original sources and check each claim you plan to use. Record a source link and checked date for every report.
2. Copy `data/sample-issue.json` to `data/archive/<slug>.json`. Give it a new `slug`, title, date, opening note, closing note and at least ten reports. A slug cannot be reused.
3. Run `npm run build`. The build stops and names the file if an issue is missing a field, has fewer than ten reports or a non-HTTPS source link.
4. Make a save point and push. The new issue is live a minute or two later.

A scheduled Claude task can do all four steps; a sample task brief is in `PUBLISHING.md`.

## Deploy

Create a Vercel project from your own repository. It needs no environment variables or storage.

## What to change for your version

Change the audience and topic in `BRIEF.md`, the tokens in `theme.css`, the visual rules in `DESIGN.md`, the sample issues in `data/`, and the publication name in `app/`. The report format is in `lib/issues.ts`. Keep original source links and checked dates whatever topic you choose.
