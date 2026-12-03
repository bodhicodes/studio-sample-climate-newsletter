# The Warming World Letter

## Who it's for
People working on climate and social impact who want a readable global scan of evidence, policy and practice, with a path back to the original source.

## What it does
Publishes a weekly web edition with at least ten short reports. This reference edition draws from global institutional sources; a fellow can choose any place, topic and audience for their own newsletter.

This week:
1. A publication home page with the latest issue and an archive.
2. An issue page that reads as one letter, with an opening note, contents, at least ten reports and a signoff.
3. A topic filter within each issue.
4. A new issue published by adding its file and pushing, so a scheduled task can publish without a database.

Later:
- A subscribe form and private subscriber list with CSV export.
- A review screen for draft issues.
- Search across all issues.

## Where the content comes from
A human or scheduled Claude research task checks original reports and writes each issue as a JSON file. Every report fact comes from a checked source. The first edition cites WMO, IEA, IRENA, UNEP, Copernicus, the World Bank, WHO, FAO and UNFCCC sources checked on 3 December 2026.

## Out of scope
- Sending email.
- Publishing a report whose source hasn't been checked.
- Limiting the newsletter template to one geography or subject.

## References
- [The Crucial Years](https://billmckibben.substack.com), Bill McKibben's newsletter: borrow the issue page that reads as one letter, in a single column with a large title.
- [Our World in Data](https://ourworldindata.org/climate-change): borrow the source and date line under every chart and figure.
- [Substack's publication and posts model](https://support.substack.com/hc/en-us/articles/29152946791188-How-can-I-publish-on-Substack): borrow the split between a publication home with the archive and a readable issue page.

## How we'll know it works
- Each issue contains at least ten reports, with a source and checked date for each one.
- The issue reads as one newsletter letter at phone width.
- Filtering shows only the selected topic without changing the source content.
- A new issue file, pushed, appears on the live site after the deploy.
- An issue file with a missing field stops the build.
