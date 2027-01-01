import { resolveArticleArtwork } from '@/lib/article-artwork';
import SafeImage from '@/components/SafeImage';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';

type Props = { posts: BlogPost[] };

export default async function BlogArchiveList({ posts }: Props) {
  const covers = await Promise.all(posts.map(resolveArticleArtwork));
  return <div className="space-y-3 sm:space-y-4">{posts.map((post, index) => {
    const image = covers[index]?.src ?? '/placeholder-backdrop.svg';
    return (
    <Link key={post.slug} href={`/blog/${post.slug}`} className="glass-card group flex min-w-0 gap-3 overflow-hidden rounded-xl p-3 transition-colors hover:border-gold/30 sm:gap-5 sm:p-4">
      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-panel sm:h-32 sm:w-44">
        <SafeImage src={image} alternateSrc={covers[index]?.fallbackSrc} alt="" fill sizes="(max-width: 639px) 112px, 176px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-gold sm:text-xs">{post.category ?? 'MovieNest'}</span>
          <time dateTime={post.updatedDate ?? post.publishedDate} className="text-[10px] font-mono text-slate-soft sm:text-xs">{new Date(post.updatedDate ?? post.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time>
        </div>
        <h2 className="line-clamp-2 font-display text-base leading-tight tracking-wide text-bone transition-colors group-hover:text-gold sm:text-xl">{post.title}</h2>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-bone/60 sm:mt-2 sm:text-sm">{post.description}</p>
      </div>
    </Link>
    );
  })}</div>;
}
