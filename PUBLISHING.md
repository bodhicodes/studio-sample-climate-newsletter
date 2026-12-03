# A weekly issue, from research to publication

Each issue is one letter with an opening note, at least ten short reports and a signoff. A report has a headline, topic, region, two paragraphs, an original source and a checked date. The sample in `data/sample-issue.json` shows the shape. A fellow can change the place, subject and audience in `BRIEF.md`.

## For the scheduled Claude task

Use this as the task brief, in a task that runs in this project folder:

> In this project folder, prepare one new issue of The Warming World Letter. Read BRIEF.md and data/sample-issue.json first. Research original institutional reports or primary sources that fit the publication's topic. Open every source and check each number, date, policy claim and quotation before writing. If a fact is unclear, leave it out or describe the uncertainty. Write at least ten distinct short reports, each with a source URL and today's checked date, and a title, opening note and signoff. Give the issue a unique date-based slug and save it as data/archive/<slug>.json. Review the file against the sources a second time. Run the production build; if it fails, stop and tell me why. Then make a save point named "Issue: <title>" and push to main. Finish with a short summary of the sources and any uncertainties.

## What the app handles

- The public pages show the latest issue and an archive, with at least ten reports in each issue.
- The topic filter narrows reports without changing the saved issue.
- The build checks every issue file's shape and source links, so a broken issue stops before it reaches the live site.
- Vercel publishes each pushed issue with the next deploy.

## What still needs a person

Check the original sources the task flagged as uncertain. Read the task summary and open the live page after each run. This reference build does not collect subscriber addresses or send email.
