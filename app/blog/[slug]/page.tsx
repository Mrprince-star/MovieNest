import type { Metadata } from 'next';
import SecretWarsEndingArticle from '@/content/avengers-doomsday-ending-explained-secret-wars.mdx';
import DoctorDoomArticle from '@/content/doctor-doom-avengers-doomsday-motives-powers-plan.mdx';
import CaptainAmericaMjolnirArticle from '@/content/why-captain-america-cant-lift-mjolnir-doomsday.mdx';
import ClayfaceArticle from '@/content/clayface-2026-where-to-watch-body-horror.mdx';
import DunePartThreeArticle from '@/content/dune-part-three-release-date-cast-dune-messiah.mdx';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { resolveArticleArtwork } from '@/lib/article-artwork';
import SafeImage from '@/components/SafeImage';
import NollywoodBoxOfficeArticle from '@/content/nollywood-box-office-revenue-vs-profit.mdx';
import NollywoodHistoryArticle from '@/content/history-of-nollywood-from-video-to-streaming.mdx';
import AvengersDoomsdayArticle from '@/content/avengers-doomsday-release-date-cast-story.mdx';
import MichaelArticle from '@/content/michael-jackson-biopic-starz-streaming-date-billion-dollar-record.mdx';
import SpiderManArticle from '@/content/spider-man-brand-new-day-box-office-record-avengers-endgame.mdx';
import HomeViewingArticle from '@/content/where-to-watch-six-2026-movies-at-home.mdx';
import PublicDomainArticle from '@/content/best-public-domain-horror-movies-free-legal.mdx';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { SITE } from '@/lib/config';
import { AUTHOR } from '@/lib/author';
import ShareButtons from '@/components/ShareButtons';
import RelatedArticles from '@/components/RelatedArticles';

const articleContent = {
  'avengers-doomsday-ending-explained-secret-wars': SecretWarsEndingArticle,
  'doctor-doom-avengers-doomsday-motives-powers-plan': DoctorDoomArticle,
  'why-captain-america-cant-lift-mjolnir-doomsday': CaptainAmericaMjolnirArticle,
  'clayface-2026-where-to-watch-body-horror': ClayfaceArticle,
  'dune-part-three-release-date-cast-dune-messiah': DunePartThreeArticle,
  'history-of-nollywood-from-video-to-streaming': NollywoodHistoryArticle,
  'nollywood-box-office-revenue-vs-profit': NollywoodBoxOfficeArticle,
  'avengers-doomsday-release-date-cast-story': AvengersDoomsdayArticle,
  'michael-jackson-biopic-starz-streaming-date-billion-dollar-record': MichaelArticle,
  'spider-man-brand-new-day-box-office-record-avengers-endgame': SpiderManArticle,
  'where-to-watch-six-2026-movies-at-home': HomeViewingArticle,
  'best-public-domain-horror-movies-free-legal': PublicDomainArticle,
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const imageUrl = (await resolveArticleArtwork(post))?.src;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.publishedDate,
      modifiedTime: post.updatedDate ?? post.publishedDate,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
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
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const ArticleContent = articleContent[slug as keyof typeof articleContent];
  if (!ArticleContent) notFound();

  const relatedPosts = getRelatedPostsForArticle(post.slug);

  // Only show an article hero when an editorial image with known provenance exists.
  const coverImage = await resolveArticleArtwork(post);
  const heroImage: string | null = coverImage?.src ?? null;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE.url}/blog/${post.slug}`,
    },
    inLanguage: 'en',
    headline: post.title,
    description: post.description,
    image: heroImage ? [new URL(heroImage, SITE.url).href] : undefined,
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
      '@type': 'Person',
      '@id': `${SITE.url}${AUTHOR.profilePath}`,
      name: AUTHOR.name,
      url: `${SITE.url}${AUTHOR.profilePath}`,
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
            <SafeImage src={heroImage} alternateSrc={coverImage?.fallbackSrc} alt={coverImage?.alt ?? ''} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
          </div>
          {coverImage && (coverImage.caption || coverImage.creator || coverImage.licenseName) && (
            <figcaption className="mx-auto max-w-3xl px-4 pt-2 text-xs leading-relaxed text-bone/55 sm:px-6 lg:px-8">
              {coverImage.caption && <span>{coverImage.caption} </span>}
              {coverImage.creator && <span>Image: {coverImage.creator}. </span>}
              {coverImage.sourceUrl && <a href={coverImage.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">Source</a>}
              {coverImage.licenseName && <span> · </span>}
              {coverImage.licenseName && (coverImage.licenseUrl
                ? <a href={coverImage.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold">{coverImage.licenseName}</a>
                : <span>{coverImage.licenseName}</span>)}
            </figcaption>
          )}
        </figure>
      )}

      <article className={`mx-auto max-w-3xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8 ${heroImage ? 'relative' : 'pt-10 sm:pt-12'}`}>
        <Link href="/blog" className="back-link mb-6 inline-flex">
          <span aria-hidden="true">←</span> Back to blog
        </Link>

        <div className="mb-5 flex items-center gap-3">
          <SafeImage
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
                year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
              })}</time>
              {post.updatedDate && (
                <> · Updated <time dateTime={post.updatedDate}>{new Date(post.updatedDate).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
                })}</time></>
              )}
            </p>
          </div>
        </div>

        <header className="mb-8">
          <h1 className="mb-4 font-display text-3xl leading-[1.08] tracking-wide sm:text-5xl">{post.title}</h1>
          <p className="text-base leading-relaxed text-bone/70 sm:text-lg">{post.description}</p>
        </header>

        <div className="space-y-7 text-[15px] leading-7 text-bone/80 sm:space-y-8 sm:text-base sm:leading-8">
          <ArticleContent />
        </div>

        {post.sources && post.sources.length > 0 && (
          <section className="mb-8 mt-10 border-t border-gold/10 pt-6" aria-labelledby="article-sources-heading">
            <h2 id="article-sources-heading" className="mb-3 font-display text-xl tracking-wide text-gold sm:text-2xl">
              Sources &amp; further reading
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-bone/70 marker:text-gold">
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold">
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mb-8 mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-gold/10 bg-panel px-3 py-1 text-xs text-bone/60">{tag}</span>
          ))}
        </div>

        <div className="border-t border-gold/10 pt-6">
          <ShareButtons url={`${SITE.url}/blog/${post.slug}`} title={post.title} />
        </div>

        {relatedPosts.length > 0 && <RelatedArticles posts={relatedPosts} title="Related Articles" />}
      </article>
    </div>
  );
}

function getRelatedPostsForArticle(slug: string) {
  return getAllPosts()
    .filter((post) => post.slug !== slug)
    .map((post) => ({
      post,
      relevance: post.tags.reduce(
        (score, tag) => score + (getPostBySlug(slug)?.tags.includes(tag) ? 1 : 0),
        0
      ),
    }))
    .filter(({ relevance }) => relevance > 0)
    .sort((a, b) =>
      b.relevance - a.relevance ||
      new Date(b.post.publishedDate).getTime() - new Date(a.post.publishedDate).getTime()
    )
    .slice(0, 6)
    .map(({ post }) => post);
}
