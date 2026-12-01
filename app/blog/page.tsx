import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getAllPosts, getCategories, getTags, getArchives, type BlogPost } from '@/lib/blog';

const PAGE_SIZE = 12;
type Props = { searchParams: Promise<{ page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(pageParam ?? '1', 10) || 1);
  return {
    title: currentPage > 1 ? `Blog — Page ${currentPage}` : 'Blog',
    description: 'Guides, lists, and deep dives on movies and TV from MovieNest.',
    alternates: { canonical: currentPage > 1 ? `/blog?page=${currentPage}` : '/blog' },
  };
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(pageParam ?? '1', 10) || 1);
  const posts = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (currentPage > totalPages) notFound();

  const pagePosts = posts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const featured = currentPage === 1 ? pagePosts[0] : undefined;
  const listPosts = featured ? pagePosts.slice(1) : pagePosts;
  // Blog archives use editorial cover art when supplied, otherwise a local placeholder.
  // They do not need per-article TMDB detail requests to render.
  const images = pagePosts.map((post) => post.coverImage?.src ?? '/placeholder-backdrop.svg');
  const featuredImage = featured ? images[0] : undefined;
  const listImages = featured ? images.slice(1) : images;

  const categories = getCategories();
  const tags = getTags();
  const archives = getArchives();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-gold">Stories, guides &amp; film talk</p>
        <h1 className="mb-3 font-display text-4xl tracking-wide sm:text-5xl">MovieNest Blog</h1>
        <p className="text-sm leading-relaxed text-bone/70 sm:text-base">Guides, lists, and honest takes on movies and TV.</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
        <div>
          {featured && (
            <section className="mb-8" aria-labelledby="featured-article-heading">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-gold">Featured story</p>
              <Link href={`/blog/${featured.slug}`} className="glass-card group grid overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                <div className="relative aspect-[16/9] bg-panel md:aspect-auto md:min-h-[260px]">
                  <Image src={featuredImage ?? '/placeholder-backdrop.svg'} alt="" fill priority sizes="(max-width: 767px) 100vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-col justify-center p-5 sm:p-7">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">{featured.category ?? 'MovieNest'}</p>
                  <h2 id="featured-article-heading" className="mb-3 font-display text-2xl leading-tight tracking-wide text-bone transition-colors group-hover:text-gold sm:text-3xl">{featured.title}</h2>
                  <p className="text-sm leading-relaxed text-bone/65">{featured.description}</p>
                  <time dateTime={featured.updatedDate ?? featured.publishedDate} className="mt-4 text-xs font-mono text-slate-soft">{featured.updatedDate ? 'Updated' : 'Published'} {formatDate(featured.updatedDate ?? featured.publishedDate)}</time>
                  <span className="mt-5 text-sm font-semibold text-gold">Read featured article <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </section>
          )}

          <section aria-label="Latest articles">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">{currentPage === 1 ? 'Latest articles' : 'More articles'}</h2>
              <span className="text-xs font-mono text-slate-soft">{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {listPosts.map((post, index) => <ArticleRow key={post.slug} post={post} image={listImages[index]} />)}
            </div>
          </section>

          {totalPages > 1 && (
            <nav aria-label="Blog pagination" className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gold/10 pt-5">
              <Link aria-disabled={currentPage === 1} tabIndex={currentPage === 1 ? -1 : 0} className={`rounded-lg border border-gold/20 px-4 py-2 text-sm ${currentPage === 1 ? 'pointer-events-none opacity-40' : 'text-bone hover:border-gold hover:text-gold'}`} href={currentPage === 2 ? '/blog' : `/blog?page=${currentPage - 1}`}>← Previous</Link>
              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <Link key={number} aria-current={number === currentPage ? 'page' : undefined} href={number === 1 ? '/blog' : `/blog?page=${number}`} className={`grid h-9 min-w-9 place-items-center rounded-lg border px-3 text-sm ${number === currentPage ? 'border-gold bg-gold/10 text-gold' : 'border-gold/15 text-bone/70 hover:border-gold hover:text-gold'}`}>{number}</Link>)}
              </div>
              <Link aria-disabled={currentPage === totalPages} tabIndex={currentPage === totalPages ? -1 : 0} className={`rounded-lg border border-gold/20 px-4 py-2 text-sm ${currentPage === totalPages ? 'pointer-events-none opacity-40' : 'text-bone hover:border-gold hover:text-gold'}`} href={`/blog?page=${currentPage + 1}`}>Next →</Link>
            </nav>
          )}
        </div>

        <aside className="space-y-6">
          <ArchivePanel title="Categories">
            {categories.map((item) => <Link key={item.slug} href={`/blog/category/${item.slug}`} className="flex items-center justify-between gap-3 py-2 text-sm text-bone/75 transition-colors hover:text-gold"><span>{item.name}</span><span className="text-xs text-slate-soft">{item.count}</span></Link>)}
          </ArchivePanel>
          <ArchivePanel title="Browse by month">
            {archives.map((item) => <Link key={`${item.year}-${item.month}`} href={`/blog/archive/${item.year}/${item.month}`} className="flex items-center justify-between gap-3 py-2 text-sm text-bone/75 transition-colors hover:text-gold"><span>{new Date(Date.UTC(Number(item.year), Number(item.month) - 1, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</span><span className="text-xs text-slate-soft">{item.count}</span></Link>)}
          </ArchivePanel>
          <ArchivePanel title="Popular tags">
            <div className="flex flex-wrap gap-2 py-2">{tags.map((tag) => <Link key={tag.slug} href={`/blog/tag/${tag.slug}`} className="rounded-full border border-gold/15 px-3 py-1.5 text-xs text-bone/70 transition-colors hover:border-gold hover:text-gold">{tag.name}</Link>)}</div>
          </ArchivePanel>
        </aside>
      </div>
    </div>
  );
}

function ArticleRow({ post, image }: { post: BlogPost; image?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className="glass-card group flex min-w-0 gap-3 overflow-hidden rounded-xl p-3 transition-colors hover:border-gold/30 sm:gap-5 sm:p-4">
      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-panel sm:h-32 sm:w-44">
        <Image src={image ?? '/placeholder-backdrop.svg'} alt="" fill sizes="(max-width: 639px) 112px, 176px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold sm:text-xs">{post.category ?? 'MovieNest'}</span>
          <time dateTime={post.updatedDate ?? post.publishedDate} className="text-[10px] font-mono text-slate-soft sm:text-xs">{formatDate(post.updatedDate ?? post.publishedDate)}</time>
        </div>
        <h3 className="line-clamp-2 font-display text-base leading-tight tracking-wide text-bone transition-colors group-hover:text-gold sm:text-xl">{post.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-bone/60 sm:mt-2 sm:text-sm">{post.description}</p>
        <span className="mt-2 text-xs font-semibold text-gold">Read article →</span>
      </div>
    </Link>
  );
}

function ArchivePanel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-xl border border-gold/10 bg-panel/50 p-4" aria-label={title}><h2 className="mb-2 font-display text-lg tracking-wide text-gold">{title}</h2>{children}</section>;
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
