# A weekly issue, from research to publication

Each issue is one letter with an opening note, at least ten short reports and a signoff. A report has a headline, topic, region, two paragraphs, an original source and a checked date. The sample in `data/sample-issue.json` shows the shape. A fellow can change the place, subject and audience in `BRIEF.md`.

## For the scheduled Claude task

Use this as the task brief after you have set up the project and its private values:

> In this project folder, prepare one new issue of The Warming World Letter. Read BRIEF.md and data/sample-issue.json first. Research original institutional reports or primary sources that fit the publication's topic. Open every source and check each number, date, policy claim and quotation before writing. If a fact is unclear, leave it out or describe the uncertainty. Write at least ten distinct short reports, each with a source URL and today's checked date. Give the issue a unique date-based slug and save its complete JSON in a new file under `.local/`. Review the JSON against the sources a second time. Show me a short summary of the sources and any uncertainties. Publish with `node --env-file=.env.local scripts/publish.mjs <file> <site-url>` only after the facts are checked. Then open the live issue and verify every source link.

The task can call `/api/draft` to get a title and opening note from checked reports if `MODEL_PROVIDER`, `MODEL_API_KEY` and `MODEL_NAME` are set. That output is a draft to review. The model does not replace source checking. The publication endpoint accepts the complete issue JSON.

## What the app handles

- The public pages show the latest issue and an archive, with at least ten reports in each issue.
- The topic filter narrows reports without changing the saved issue.
- The publish endpoint checks the issue shape and source links, rejects duplicate slugs, and saves an accepted issue without a redeploy.
- Local publishing writes to `.local/issues/`. On Vercel, connect a public Blob store to save new issues between deploys.

## What still needs a person

Check the original sources before publishing. Read the task summary and open the live page after each run. This reference build does not collect subscriber addresses or send email.
