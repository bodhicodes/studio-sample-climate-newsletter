import Link from "next/link";

export default function NotFound() {
  return <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8"><p className="text-sm font-bold uppercase tracking-label text-accent">Issue not found</p><h1 className="mt-3 font-display text-4xl">That issue isn’t on the shelf.</h1><Link href="/" className="mt-6 inline-block font-semibold text-accent underline underline-offset-4">Go to the latest issue</Link></div>;
}
