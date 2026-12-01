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

  let imageUrl: string | undefined = post.coverImage?.src;
  if (!imageUrl && post.featureMovieId) {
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
      modifiedTime: post.updatedDate ?? post.publishedDate,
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

  let heroImage: string | null = post.coverImage?.src ?? null;
  if (!heroImage && post.featureMovieId) {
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
    dateModified: post.updatedDate ?? post.publishedDate,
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
        <figure>
          <div className="relative h-56 w-full overflow-hidden bg-panel sm:h-80 lg:h-96">
            <Image src={heroImage} alt={post.coverImage?.alt ?? ""} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
          </div>
          {post.coverImage && (post.coverImage.caption || post.coverImage.creator || post.coverImage.licenseName) && (
            <figcaption className="mx-auto max-w-3xl px-4 pt-2 text-xs leading-relaxed text-bone/55 sm:px-6 lg:px-8">
              {post.coverImage.caption && <span>{post.coverImage.caption} </span>}
              {post.coverImage.creator && <span>Image: {post.coverImage.creator}. </span>}
              {post.coverImage.sourceUrl && <a href={post.coverImage.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">Source</a>}
              {post.coverImage.licenseName && <span> · </span>}
              {post.coverImage.licenseName && (post.coverImage.licenseUrl
                ? <a href={post.coverImage.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">{post.coverImage.licenseName}</a>
                : <span>{post.coverImage.licenseName}</span>)}
            </figcaption>
          )}
        </figure>
      )}

      <article className={`mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 ${heroImage ? '-mt-12 relative sm:-mt-16' : 'pt-10 sm:pt-12'}`}>
        <Link href="/blog" className="back-link mb-6">
          <span aria-hidden="true">←</span> Back to blog
        </Link>

        <div className="mb-5 flex items-center gap-3">
          <Image
            src={AUTHOR.imageUrl}
            alt=""
            width={40}
            height={40}
            unoptimized
            className="h-10 w-10 rounded-full border border-gold/30 object-cover"
          />
          <div>
            <p className="text-sm text-bone">
              By <Link href={AUTHOR.profilePath} className="text-gold underline underline-offset-4 hover:text-gold-light">{AUTHOR.name}</Link>
            </p>
            <p className="text-xs font-mono text-slate-soft">
              Published <time dateTime={post.publishedDate}>{new Date(post.publishedDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC',
              })}</time>
              {post.updatedDate && (
                <> · Updated <time dateTime={post.updatedDate}>{new Date(post.updatedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  timeZone: 'UTC',
                })}</time></>
              )}
            </p>
          </div>
        </div>

        <header className="mb-8">
          <h1 className="mb-4 font-display text-3xl leading-[1.08] tracking-wide sm:text-5xl">
            {post.title}
          </h1>
          <p className="text-base leading-relaxed text-bone/70 sm:text-lg">
            {post.description}
          </p>
        </header>

        <div className="space-y-7 text-[15px] leading-7 text-bone/80 sm:space-y-8 sm:text-base sm:leading-8">
          {post.sections.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 className="mb-3 font-display text-xl leading-tight tracking-wide text-gold sm:text-2xl">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} className="mb-4 last:mb-0" dangerouslySetInnerHTML={{ __html: p }} />
              ))}
              {section.images?.map((image) => (
                <figure key={image.src} className="my-7 overflow-hidden rounded-xl border border-gold/10 bg-panel">
                  <div className="relative aspect-[16/9] w-full">
                    <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
                  </div>
                  {(image.caption || image.creator || image.sourceUrl || image.licenseName) && (
                    <figcaption className="space-y-1 px-3 py-2 text-xs leading-relaxed text-bone/60 sm:px-4">
                      {image.caption && <p>{image.caption}</p>}
                      <p>
                        {image.creator && <span>Image: {image.creator}. </span>}
                        {image.sourceUrl && <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">Source</a>}
                        {image.licenseName && <span> · </span>}
                        {image.licenseName && (image.licenseUrl
                          ? <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">{image.licenseName}</a>
                          : <span>{image.licenseName}</span>)}
                      </p>
                    </figcaption>
                  )}
                </figure>
              ))}
            </section>
          ))}
        </div>

        {post.sources && post.sources.length > 0 && (
          <section className="mb-8 mt-10 border-t border-gold/10 pt-6" aria-labelledby="article-sources-heading">
            <h2 id="article-sources-heading" className="mb-3 font-display text-xl tracking-wide text-gold sm:text-2xl">
              Sources &amp; further reading
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-bone/70 marker:text-gold">
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold"
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mb-8 mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-gold/10 bg-panel px-3 py-1 text-xs text-bone/60">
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
      </article>
    </div>
  );
}
