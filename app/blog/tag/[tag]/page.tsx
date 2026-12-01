import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BlogArchiveList from '@/components/BlogArchiveList';
import BlogArchivePagination, { BLOG_ARCHIVE_PAGE_SIZE, getArchivePageNumber } from '@/components/BlogArchivePagination';
import { getAllPosts, getTags, MIN_INDEXABLE_ARCHIVE_POSTS } from '@/lib/blog';

type Props = { params: Promise<{ tag: string }>; searchParams: Promise<{ page?: string }> };

export function generateStaticParams() {
  return getTags().map((item) => ({ tag: item.slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ tag }, { page: pageParam }] = await Promise.all([params, searchParams]);
  const currentPage = getArchivePageNumber(pageParam);
  const item = getTags().find((entry) => entry.slug === tag);
  return item ? {
    title: currentPage > 1 ? `Articles tagged ${item.name}: Page ${currentPage}` : `Articles tagged ${item.name}`,
    description: `MovieNest articles tagged ${item.name}.`,
    alternates: { canonical: currentPage > 1 ? `/blog/tag/${tag}?page=${currentPage}` : `/blog/tag/${tag}` },
    robots: {
      index: item.count >= MIN_INDEXABLE_ARCHIVE_POSTS,
      follow: true,
      googleBot: { index: item.count >= MIN_INDEXABLE_ARCHIVE_POSTS, follow: true },
    },
  } : {};
}

export default async function TagArchivePage({ params, searchParams }: Props) {
  const [{ tag }, { page: pageParam }] = await Promise.all([params, searchParams]);
  const item = getTags().find((entry) => entry.slug === tag);
  if (!item) notFound();

  const posts = getAllPosts().filter((post) => post.tags.includes(item.name));
  const totalPages = Math.max(1, Math.ceil(posts.length / BLOG_ARCHIVE_PAGE_SIZE));
  const currentPage = getArchivePageNumber(pageParam);
  if (currentPage > totalPages) notFound();
  const pagePosts = posts.slice((currentPage - 1) * BLOG_ARCHIVE_PAGE_SIZE, currentPage * BLOG_ARCHIVE_PAGE_SIZE);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link href="/blog" className="back-link mb-6 inline-flex">← Back to blog</Link>
      <header className="mb-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">Tag archive</p>
        <h1 className="font-display text-3xl tracking-wide sm:text-5xl">{item.name}</h1>
        <p className="mt-2 text-sm text-bone/65">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p>
      </header>
      <BlogArchiveList posts={pagePosts} />
      <BlogArchivePagination basePath={`/blog/tag/${tag}`} currentPage={currentPage} totalPages={totalPages} />
    </main>
  );
}
