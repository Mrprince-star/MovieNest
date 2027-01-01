import { resolveArticleArtwork } from '@/lib/article-artwork';
import SafeImage from '@/components/SafeImage';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';

type Props = {
  posts: BlogPost[];
  title?: string;
};

export default async function RelatedArticles({ posts, title = 'Related Articles' }: Props) {
  if (posts.length === 0) return null;

  const cards = await Promise.all(posts.slice(0, 6).map(async (post) => {
    const cover = await resolveArticleArtwork(post);
    return { ...post, image: cover?.src ?? '/placeholder-backdrop.svg', alternateSrc: cover?.fallbackSrc };
  }));

  return (
    <section className="mt-12 border-t border-gold/10 pt-8" aria-labelledby="related-articles-heading">
      <h2 id="related-articles-heading" className="font-display text-2xl sm:text-3xl tracking-wide text-gold mb-5">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {cards.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="glass-card rounded-lg overflow-hidden min-w-0 group"
          >
            <div className="relative aspect-[16/10] bg-panel">
              <SafeImage
                src={post.image}
                alternateSrc={post.alternateSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 280px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3">
              <p className="text-[10px] sm:text-xs uppercase tracking-wider text-gold/80 mb-1">
                {post.tags[0] ?? 'MovieNest'}
              </p>
              <h3 className="text-xs sm:text-sm font-semibold leading-snug text-bone line-clamp-3 group-hover:text-gold">
                {post.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
