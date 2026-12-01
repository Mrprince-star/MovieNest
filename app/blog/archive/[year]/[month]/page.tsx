import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BlogArchiveList from '@/components/BlogArchiveList';
import { getAllPosts, getArchives } from '@/lib/blog';

type Props = { params: Promise<{ year: string; month: string }> };

export function generateStaticParams() {
  return getArchives().map((item) => ({ year: item.year, month: item.month }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, month } = await params;
  const exists = getArchives().some((item) => item.year === year && item.month === month);
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, 1));
  const label = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return exists ? { title: `Archive: ${label}`, description: `MovieNest articles published in ${label}.`, alternates: { canonical: `/blog/archive/${year}/${month}` } } : {};
}

export default async function MonthArchivePage({ params }: Props) {
  const { year, month } = await params;
  const exists = getArchives().some((item) => item.year === year && item.month === month);
  if (!exists) notFound();
  const posts = getAllPosts().filter((post) => {
    const date = new Date(post.publishedDate);
    return date.getUTCFullYear() === Number(year) && date.getUTCMonth() + 1 === Number(month);
  });
  const label = new Date(Date.UTC(Number(year), Number(month) - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"><Link href="/blog" className="back-link mb-6 inline-flex">← Back to blog</Link><header className="mb-8"><p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">Monthly archive</p><h1 className="font-display text-3xl tracking-wide sm:text-5xl">{label}</h1><p className="mt-2 text-sm text-bone/65">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p></header><BlogArchiveList posts={posts} /></main>;
}
