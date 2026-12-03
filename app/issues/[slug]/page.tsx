import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportList } from "@/components/report-list";
import { formatDate } from "@/lib/format";
import { getIssue, listIssues } from "@/lib/issues";

const eyebrow = "text-sm font-bold uppercase tracking-label text-accent";

export async function generateStaticParams() {
  return (await listIssues()).map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const issue = await getIssue(slug);
  return { title: issue?.title || "Issue" };
}

export default async function IssuePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issue = await getIssue(slug);
  if (!issue) notFound();
  const wordCount = [issue.intro, issue.closing, ...issue.reports.flatMap((report) => [report.headline, report.summary, report.detail])].join(" ").trim().split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="bg-paper px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl"><Link href="/#archive" className="text-sm font-semibold text-muted hover:text-accent hover:underline">← All issues</Link></div>
      <article className="mx-auto mt-6 max-w-3xl border border-line border-t-4 border-t-accent bg-surface shadow-paper">
        <div className="px-5 py-8 sm:px-12 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5"><span className={eyebrow}>The Warming World Letter</span><span className={eyebrow}>Web edition</span></div>
          <header className="pt-10 sm:pt-14">
            <p className={eyebrow}>Sample issue · {formatDate(issue.publishedAt)}</p>
            <h1 className="mt-3 font-display text-issue tracking-headline">{issue.title}</h1>
            <div className="mt-8 flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-avatar bg-accent font-display text-2xl text-sheet" aria-hidden="true">W</span><div><strong className="block">The Warming World Letter</strong><span className="block text-sm text-muted">{formatDate(issue.publishedAt)} · {issue.reports.length} reports · About {readingMinutes} min read</span></div></div>
          </header>
          <div className="mt-12 border-t border-line pt-10"><p className="font-display text-xl leading-loose first-letter:float-left first-letter:mr-2 first-letter:text-dropcap first-letter:text-accent">{issue.intro}</p></div>
          <ReportList reports={issue.reports} />
          <div className="mt-16 border-t-2 border-ink pt-9"><p className="font-display text-xl leading-loose">{issue.closing}</p><p className="mt-6 font-display text-2xl italic text-accent">The Warming World Letter</p></div>
        </div>
      </article>
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-between gap-4 text-sm"><Link href="/#archive" className="font-semibold text-muted hover:text-accent hover:underline">← Back to the archive</Link><span className="text-muted">A Terra Studio sample publication</span></div>
    </div>
  );
}
