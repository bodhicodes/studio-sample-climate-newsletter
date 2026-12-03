# CLAUDE.md: The Warming World Letter

## Read first
This site publishes a weekly web edition with at least ten short reports.
@BRIEF.md
@DESIGN.md
@STATE.md
- Read `theme.css` before you write or change any styles.
- In a new session, start from Next in `STATE.md` and tell me where we left off.

## Token classes only
- Preserve the editorial issue layout in `DESIGN.md`; use Tailwind classes for layout.
- Style with the token classes from `theme.css`, including `bg-paper`, `text-ink`, `text-accent` and `font-display`. Do not add one-off colours, fonts, sizes or inline styles.
- Use the `tailwind-design` skill whenever you write or change styles. If a value is missing, propose a new named token and check its contrast before adding it.
- Keep body copy at `text-base` or larger. Use `text-sm` only for dates, labels and source metadata.

## One feature per step, then a builder's log
- Build one small feature at a time. Before each step, say which files you will change and wait for my go-ahead.
- Explain what changed and how to check it in plain language.
- Update `STATE.md` after each step: tick finished work, set Next, and record decisions with reasons. Put new ideas in Later.

## A source and a date beside every number
- Keep every report fact tied to an original source URL and a checked date. If a fact is uncertain, say so or leave it out.
- Put the source and checked date on the issue page beside each report, including any number used in its summary or detail.

## Ask before adding
- Ask before adding a package or service. The current app needs only Next.js, Tailwind and Vercel Blob. Ask before adding a new top-level folder.
- Never put a key or publishing token in browser code, committed files, a URL, or a log. `.env.local` stays local.

The reference repository is study material. Fellows should read it on GitHub, then build in their own project folder. Do not make this repository their remote or push a fellow's work here.
