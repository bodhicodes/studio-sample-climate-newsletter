"use client";

import { useState } from "react";
import type { Report } from "@/lib/issues";
import { formatDate } from "@/lib/format";

const eyebrow = "text-sm font-bold uppercase tracking-label text-accent";

export function ReportList({ reports }: { reports: Report[] }) {
  const [category, setCategory] = useState("All reports");
  const categories = ["All reports", ...new Set(reports.map((report) => report.category))];
  const shown = category === "All reports" ? reports : reports.filter((report) => report.category === category);

  return (
    <section aria-labelledby="reports-heading" className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-5 border-t-2 border-ink pt-6">
        <div><p className={eyebrow}>Your reading list</p><h2 id="reports-heading" className="mt-2 font-display text-3xl tracking-headline sm:text-4xl">Inside this issue</h2></div>
        <label className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted" htmlFor="category-filter">Browse by topic
          <select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)} className="max-w-44 rounded-control border border-field bg-sheet px-2 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {categories.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p className="sr-only" aria-live="polite">Showing {shown.length} of {reports.length} reports</p>
      <ol className="mt-7 flex flex-col gap-3 bg-soft p-6">
        {shown.map((report, index) => <li key={report.id}><a href={`#${report.id}`} className="flex gap-4 font-display text-base hover:text-accent hover:underline"><span className="shrink-0 pt-1 font-sans text-sm font-bold text-accent">{String(index + 1).padStart(2, "0")}</span>{report.headline}</a></li>)}
      </ol>
      <div>
        {shown.map((report, index) => (
          <article key={report.id} id={report.id} className="mt-12 scroll-mt-8 border-t border-line pt-11">
            <p className={eyebrow}>{String(index + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {report.category} <span aria-hidden="true">/</span> {report.region}</p>
            <h3 className="mt-4 font-display text-3xl leading-tight tracking-headline sm:text-4xl">{report.headline}</h3>
            <div className="mt-5 space-y-4 font-display text-lg leading-loose text-body"><p>{report.summary}</p><p>{report.detail}</p></div>
            <p className="mt-6 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-l-2 border-accent pl-4 text-sm text-muted"><span>Source: {report.sourceName} · Checked {formatDate(report.checkedAt)}</span><a href={report.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline underline-offset-4">Read the original <span aria-hidden="true">↗</span></a></p>
          </article>
        ))}
      </div>
    </section>
  );
}
