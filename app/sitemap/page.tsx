import type { Metadata } from 'next';
import Link from 'next/link';
import { getSitemapGroups } from '@/lib/sitemap';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'Browse MovieNest editorial articles, movie reviews, site sections and policies in one organised directory.',
  alternates: { canonical: '/sitemap' },
};

export default function SitemapPage() {
  const groups = getSitemapGroups();
  const count = groups.reduce((total, group) => total + group.entries.length, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="mb-8 rounded-2xl border border-gold/20 bg-panel/60 p-6 sm:p-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-gold">MovieNest directory</p>
        <h1 className="mb-3 font-display text-4xl tracking-wide sm:text-6xl">Sitemap</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-bone/75 sm:text-base">
          Find editorial articles, original movie reviews, important website sections and policies in one place.
          This directory updates as our editorial library grows.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          <span className="rounded-lg border border-gold/20 px-3 py-2 text-gold">{count} listed pages</span>
          <a href="/sitemap.xml" className="underline underline-offset-4 text-bone/75 hover:text-gold">XML sitemap for search engines</a>
        </div>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.title} className="min-w-0 rounded-xl border border-gold/15 bg-panel/40 p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-gold/10 pb-3">
              <h2 className="font-display text-2xl tracking-wide text-gold">{group.title}</h2>
              <span className="text-xs text-bone/60">{group.entries.length} pages</span>
            </div>
            <ul className="divide-y divide-gold/10">
              {group.entries.map((entry) => (
                <li key={entry.path}>
                  <Link href={entry.path} className="group flex items-start justify-between gap-4 rounded py-3 text-sm leading-relaxed text-bone/80 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                    <span className="min-w-0 break-words">{entry.label}</span>
                    <span aria-hidden="true" className="shrink-0 text-gold/70">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
