import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "The Warming World Letter", template: "%s | The Warming World Letter" },
  description: "A sample global climate newsletter with ten sourced reports in every issue.",
};

const eyebrow = "text-sm font-bold uppercase tracking-label text-accent";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-surface font-sans text-base text-ink antialiased">
        <header className="border-b border-line bg-surface">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-8 sm:py-5">
            <Link href="/" className="whitespace-nowrap font-display text-xl font-bold tracking-headline sm:text-2xl">The Warming World Letter<span className="text-accent">.</span></Link>
            <nav aria-label="Main navigation" className="flex gap-6 font-semibold">
              <Link href="/" className="hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Home</Link>
              <Link href="/#archive" className="hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Archive</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-24 border-t border-line bg-paper text-muted">
          <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14 md:flex-row md:gap-12">
            <div className="md:flex-3">
              <p className={eyebrow}>A learning publication</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-headline text-ink">The Warming World Letter<span className="text-accent">.</span></h2>
              <p className="mt-4 max-w-xl leading-relaxed">This repository is a learning project for the Terra Studio Intensive. Its sample issues show how to bring several sourced reports into one readable edition. Check the original source and date before using a claim in your own work.</p>
            </div>
            <div className="flex flex-col justify-center border-t border-line pt-6 md:flex-2 md:border-t-0 md:border-l md:pt-0 md:pl-10">
              <p className={eyebrow}>Built by</p>
              <a href="https://www.project3rdrock.com/" target="_blank" rel="noopener noreferrer" className="mt-2 self-start font-display text-lg font-bold text-ink underline decoration-accent underline-offset-4 hover:text-accent">Project 3rd Rock ↗</a>
              <p className={`${eyebrow} mt-6`}>For the</p>
              <a href="https://studio.terra.do/intensive" target="_blank" rel="noopener noreferrer" className="mt-2 self-start font-display text-lg font-bold text-ink underline decoration-accent underline-offset-4 hover:text-accent">Terra Studio Intensive program ↗</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
