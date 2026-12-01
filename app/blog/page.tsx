import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/blog';
import { getDetails, IMG } from '@/lib/tmdb';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides, lists, and deep dives on movies and TV from MovieNest.',
  alternates: {
    canonical: '/blog',
  },
};

export default async function BlogIndexPage() {
  const posts = getAllPosts();

  const postsWithImages = await Promise.all(
    posts.map(async (post) => {
      let image = post.coverImage?.src ?? '/placeholder-backdrop.svg';
      if (!post.coverImage && post.featureMovieId) {
        const movie = await getDetails('movie', String(post.featureMovieId));
        if (movie?.backdrop_path) image = IMG.backdrop(movie.backdrop_path, 'w780');
        else if (movie?.poster_path) image = IMG.poster(movie.poster_path, 'w500');
      }
      return { ...post, image };
    })
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-8 max-w-2xl sm:mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-gold">Stories, guides &amp; film talk</p>
        <h1 className="mb-3 font-display text-4xl tracking-wide sm:text-5xl">MovieNest Blog</h1>
        <p className="text-sm leading-relaxed text-bone/70 sm:text-base">
          Guides, lists, and honest takes on movies and TV.
        </p>
      </header>

      <section aria-label="Latest articles">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {postsWithImages.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-card group flex min-w-0 flex-col overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-panel">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold/90 sm:text-xs">
                    {post.category ?? post.tags[0] ?? 'MovieNest'}
                  </span>
                  <time dateTime={post.updatedDate ?? post.publishedDate} className="text-[11px] font-mono text-slate-soft">
                    {post.updatedDate ? 'Updated' : 'Published'} {new Date(post.updatedDate ?? post.publishedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                </div>
                <h2 className="mb-2 line-clamp-3 font-display text-xl leading-tight tracking-wide text-bone transition-colors group-hover:text-gold sm:text-2xl">
                  {post.title}
                </h2>
                <p className="line-clamp-3 text-sm leading-relaxed text-bone/65">
                  {post.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 self-start text-xs font-semibold text-gold transition-colors group-hover:text-gold-light">
                  Read article <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
