import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { getDetails, IMG } from '@/lib/tmdb';
import { SITE } from '@/lib/config';
import { AUTHOR } from '@/lib/author';
import ShareButtons from '@/components/ShareButtons';
import RelatedArticles from '@/components/RelatedArticles';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  let imageUrl: string | undefined;
  if (post.featureMovieId) {
    const movie = await getDetails('movie', String(post.featureMovieId));
    if (movie?.backdrop_path) {
      imageUrl = IMG.backdrop(movie.backdrop_path, 'w1280');
    }
  }

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedDate,
      images: imageUrl ? [{ url: imageUrl, width: 1280, height: 720 }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
      },
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const relatedPosts = getRelatedPosts(post.slug, 6);

  let heroImage: string | null = null;
  if (post.featureMovieId) {
    const movie = await getDetails('movie', String(post.featureMovieId));
    if (movie?.backdrop_path) {
      heroImage = IMG.backdrop(movie.backdrop_path, 'w1280');
    }
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    image: heroImage ? [heroImage] : undefined,
    datePublished: post.publishedDate,
    author: {
      '@type': 'Person',
      '@id': `${SITE.url}${AUTHOR.profilePath}`,
      name: AUTHOR.name,
      url: `${SITE.url}${AUTHOR.profilePath}`,
      image: AUTHOR.imageUrl,
      sameAs: [AUTHOR.externalProfileUrl],
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/logo.png`,
      },
    },
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {heroImage && (
        <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
          <Image src={heroImage} alt={post.title} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        </div>
      )}

      <div className={`mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 ${heroImage ? '-mt-16 relative' : 'pt-12'}`}>
        <Link href="/blog" className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3.5 py-2 text-sm text-bone/80 transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold">
          ← Back to Blog
        </Link>

        <div className="flex items-center gap-3 mb-5">
          <Image
            src={AUTHOR.imageUrl}
            alt=""
            width={40}
            height={40}
            unoptimized
            className="w-10 h-10 rounded-full object-cover border border-gold/30"
          />
          <div>
            <p className="text-sm text-bone">
              By <Link href={AUTHOR.profilePath} className="text-gold hover:text-gold-light underline underline-offset-4">{AUTHOR.name}</Link>
            </p>
            <p className="text-xs font-mono text-slate-soft">
              Published {new Date(post.publishedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC',
              })}
            </p>
          </div>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-8">{post.title}</h1>

        <div className="space-y-8 text-bone/80 leading-relaxed">
          {post.sections.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2 className="font-display text-2xl tracking-wide text-gold mb-3">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mb-4" dangerouslySetInnerHTML={{ __html: p }} />
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-10 mb-8">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-panel border border-gold/10 px-3 py-1 text-xs text-bone/60"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="border-t border-gold/10 pt-6">
          <ShareButtons url={`${SITE.url}/blog/${post.slug}`} title={post.title} />
        </div>

        {relatedPosts.length > 0 && (
          <RelatedArticles posts={relatedPosts} title="Related Articles" />
        )}
      </div>
    </div>
  );
}
