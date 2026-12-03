# STATE: The Warming World Letter

## Build scope
- [x] Publication home: the home page shows the latest edition and three archive editions, and each one opens its own issue page.
- [x] Issue page: an issue reads as one letter, with an opening note, contents, at least ten reports and a signoff, and every report shows a source link and a checked date.
- [x] Topic filter: choosing a topic in an issue's contents shows only that topic's reports, and choosing All brings the rest back.
- [x] Publishing: a new file in `data/archive/` appears in the archive after a build, and a file with a missing field stops the build with its name.
- [x] Live deploy: the site is on Vercel, and a pushed issue appears there after the deploy.

## Later
- Subscribe form, consent text, private subscriber storage and deletion process.
- Subscriber admin and CSV export.
- Draft review page.
- Search across all issues.
- Sending email (out of scope for this practice build).
- Publishing a report whose source hasn't been checked (out of scope).
- Limiting the template to one geography or subject (out of scope).

## Done
- [x] BRIEF.md written (Module 1).
- [x] theme.css and DESIGN.md written (Module 2).
- [x] CLAUDE.md written with five build-kit sections and @ imports (Module 3).
- [x] Four global sample issues with ten sourced reports each.
- [x] Learning-project footer links Project 3rd Rock and Terra Studio Intensive.
- [x] Home and issue pages, archive links and footer checked in the browser; lint and production build pass.
- [x] Pages moved to the theme.css token classes and checked in the desktop browser.

## Next
- [ ] Check the home and issue pages at phone width.

## Decisions and why
- 3 Dec 2026: No geography in the report schema. The example is meant to be adapted to any place or topic.
- 3 Dec 2026: At least ten reports per issue, written as prose in one edition. It should read as a newsletter, not a list of links.
- 3 Dec 2026: Issues are files in `data/archive/`, published by a push. No database, storage or publishing key to set up, and every issue is a save point that can be undone.
- 3 Dec 2026: Removed the publish endpoint, Vercel Blob and the model draft route. A scheduled Claude task writes and checks the issue itself.
- 3 Dec 2026: Visual tokens live in theme.css and pages use Tailwind classes. That is the Week 7 build pattern fellows follow.
- 3 Dec 2026: `muted` darkened to #6c6a63. The old value was 4.46:1 on paper, below AA for the footer and the issue page's back links.

## Last session
- 3 Dec 2026: Moved the visual tokens into theme.css, converted the pages to token classes, added three archive editions and merged the build-kit sections into CLAUDE.md. Pick up at Next: check the home and issue pages at phone width.
- 3 Dec 2026: Switched publishing to files and pushes; removed the API routes, Blob and every environment variable. Pick up at Next: check the home and issue pages at phone width.
