import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import BlogArchiveList from '@/components/BlogArchiveList';
import BlogArchivePagination, { BLOG_ARCHIVE_PAGE_SIZE, getArchivePageNumber } from '@/components/BlogArchivePagination';
import { getAllPosts, getArchives } from '@/lib/blog';

type Props = { params: Promise<{ year: string; month: string }>; searchParams: Promise<{ page?: string }> };

export function generateStaticParams() {
  return getArchives().map((item) => ({ year: item.year, month: item.month }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ year, month }, { page: pageParam }] = await Promise.all([params, searchParams]);
  const currentPage = getArchivePageNumber(pageParam);
  const exists = getArchives().some((item) => item.year === year && item.month === month);
  const label = new Date(Date.UTC(Number(year), Number(month) - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return exists ? {
    title: currentPage > 1 ? `Archive: ${label}, Page ${currentPage}` : `Archive: ${label}`,
    description: `MovieNest articles published in ${label}.`,
    robots: {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    },
    alternates: { canonical: currentPage > 1 ? `/blog/archive/${year}/${month}?page=${currentPage}` : `/blog/archive/${year}/${month}` },
  } : {};
}

export default async function MonthArchivePage({ params, searchParams }: Props) {
  const [{ year, month }, { page: pageParam }] = await Promise.all([params, searchParams]);
  const exists = getArchives().some((item) => item.year === year && item.month === month);
  if (!exists) notFound();

  const posts = getAllPosts().filter((post) => {
    const date = new Date(post.publishedDate);
    return date.getUTCFullYear() === Number(year) && date.getUTCMonth() + 1 === Number(month);
  });
  const totalPages = Math.max(1, Math.ceil(posts.length / BLOG_ARCHIVE_PAGE_SIZE));
  const currentPage = getArchivePageNumber(pageParam);
  if (currentPage > totalPages) notFound();
  const pagePosts = posts.slice((currentPage - 1) * BLOG_ARCHIVE_PAGE_SIZE, currentPage * BLOG_ARCHIVE_PAGE_SIZE);
  const label = new Date(Date.UTC(Number(year), Number(month) - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link href="/blog" className="back-link mb-6 inline-flex">← Back to blog</Link>
      <header className="mb-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-gold">Monthly archive</p>
        <h1 className="font-display text-3xl tracking-wide sm:text-5xl">{label}</h1>
        <p className="mt-2 text-sm text-bone/65">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</p>
      </header>
      <BlogArchiveList posts={pagePosts} />
      <BlogArchivePagination basePath={`/blog/archive/${year}/${month}`} currentPage={currentPage} totalPages={totalPages} />
    </main>
  );
}
