import Link from "next/link";
import { formatDate } from "@/lib/format";
import { listIssues } from "@/lib/issues";

export const dynamic = "force-dynamic";

const eyebrow = "text-sm font-bold uppercase tracking-label text-accent";

export default async function Home() {
  const issues = await listIssues();
  const latest = issues[0];

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <section className="py-16 text-center sm:py-24" aria-labelledby="publication-title">
        <p className={eyebrow}>A sample global climate newsletter</p>
        <h1 id="publication-title" className="mt-3 font-display text-hero font-bold tracking-display">The Warming World Letter<span className="text-accent">.</span></h1>
        <p className="mx-auto mt-7 max-w-3xl font-display text-xl text-ink sm:text-2xl">Each issue brings ten sourced reports into one letter about climate work around the world.</p>
        <p className="mx-auto mt-5 max-w-2xl leading-loose text-muted">A weekly reading note on climate, energy, nature and the choices shaping them. Each report points to the original source, so you can go deeper whenever a story touches your work.</p>
      </section>

      <section aria-labelledby="latest-heading" className="border border-line border-t-4 border-t-accent bg-sheet shadow-paper">
        <div className="flex flex-wrap justify-between gap-2 border-b border-line px-6 py-3 text-sm font-bold uppercase tracking-label text-muted sm:px-11"><span>Latest edition</span><span>{formatDate(latest.publishedAt)}</span></div>
        <div className="px-6 py-12 sm:px-11 sm:py-14">
          <p className={eyebrow}>The Warming World Letter · {latest.reports.length} reports</p>
          <h2 id="latest-heading" className="mt-3 max-w-2xl font-display text-feature tracking-headline"><Link href={`/issues/${latest.slug}`} className="hover:text-accent">{latest.title}</Link></h2>
          <p className="mt-6 max-w-2xl font-display text-lg leading-relaxed text-body line-clamp-3">{latest.intro}</p>
          <Link href={`/issues/${latest.slug}`} className="mt-7 inline-flex items-center gap-2 border-b-2 border-accent pb-1 font-bold text-accent hover:gap-3">Read the full issue <span aria-hidden="true">→</span></Link>
        </div>
        <div className="border-t border-line bg-soft px-6 py-8 sm:px-11">
          <p className={eyebrow}>In this edition</p>
          <ol className="mt-4 flex flex-col gap-2">{latest.reports.slice(0, 3).map((report, index) => <li key={report.id} className="flex gap-5 font-display text-lg"><span className="pt-1 font-sans text-sm font-bold text-accent">{String(index + 1).padStart(2, "0")}</span><Link href={`/issues/${latest.slug}#${report.id}`} className="hover:underline">{report.headline}</Link></li>)}</ol>
          <p className="mt-4 text-sm text-muted">And {latest.reports.length - 3} more reports inside.</p>
        </div>
      </section>

      <section id="archive" aria-labelledby="archive-heading" className="mt-20 scroll-mt-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4"><div><p className={eyebrow}>Every edition</p><h2 id="archive-heading" className="mt-1 font-display text-4xl tracking-headline">The archive</h2></div><p className="text-muted">Read at your own pace.</p></div>
        <div>{issues.map((issue) => <Link key={issue.slug} href={`/issues/${issue.slug}`} className="flex flex-col gap-1 border-b border-line py-6 hover:text-accent sm:flex-row sm:items-center sm:gap-5"><span className="text-sm text-muted sm:w-36 sm:shrink-0">{formatDate(issue.publishedAt)}</span><span className="flex-1 font-display text-xl">{issue.title}</span><span className="whitespace-nowrap text-sm text-muted">{issue.reports.length} reports <span className="text-accent" aria-hidden="true">↗</span></span></Link>)}</div>
      </section>
    </div>
  );
}
