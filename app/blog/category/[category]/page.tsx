import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BlogArchiveList from '@/components/BlogArchiveList';
import { getAllPosts, getCategories, MIN_INDEXABLE_ARCHIVE_POSTS } from '@/lib/blog';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getCategories().map((item) => ({ category: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const item = getCategories().find((entry) => entry.slug === category);
  return item ? {
    title: `${item.name} Articles`,
    description: `MovieNest articles filed under ${item.name}.`,
    alternates: { canonical: `/blog/category/${category}` },
    robots: {
      index: item.count >= MIN_INDEXABLE_ARCHIVE_POSTS,
      follow: true,
      googleBot: { index: item.count >= MIN_INDEXABLE_ARCHIVE_POSTS, follow: true },
    },
  } : {};
}

export default async function CategoryArchivePage({ params }: Props) {
  const { category } = await params;
  const item = getCategories().find((entry) => entry.slug === category);
  if (!item) notFound();
  const posts = getAllPosts().filter((post) => post.category === item.name);
  return <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"><Link href="/blog" className="back-link mb-6 inline-flex">← Back to blog</Link><header className="mb-8"><p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">Category archive</p><h1 className="font-display text-3xl tracking-wide sm:text-5xl">{item.name}</h1><p className="mt-2 text-sm text-bone/65">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p></header><BlogArchiveList posts={posts} /></main>;
}
