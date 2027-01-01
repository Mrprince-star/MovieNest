import type { Metadata } from 'next';
import SafeImage from '@/components/SafeImage';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDetails, IMG } from '@/lib/tmdb';
import { findCatalogEntry } from '@/lib/catalog';
import { getPostsForMovie } from '@/lib/blog';
import { getReview } from '@/lib/reviews';
import { SITE } from '@/lib/config';
import Shelf from '@/components/Shelf';
import WatchlistButton from '@/components/WatchlistButton';
import ShareButtons from '@/components/ShareButtons';

export const revalidate = 3600;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const movie = await getDetails('movie', id);
  if (!movie) return {};
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : '';
  const hasOriginalEditorialContent = Boolean(getReview(Number(id)));
  return {
    title: `${movie.title} (${year}): ${getReview(Number(id)) ? 'Review and Details' : 'Cast, Trailer and Details'}`,
    description: movie.overview?.slice(0, 155),
    robots: { index: hasOriginalEditorialContent, follow: true },
    alternates: {
      canonical: `/movies/${id}`,
    },
    openGraph: {
      title: `${movie.title} (${year})`,
      description: movie.overview?.slice(0, 155),
      images: movie.backdrop_path ? [IMG.backdrop(movie.backdrop_path)] : [],
    },
  };
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const movie = await getDetails('movie', id);
  if (!movie) notFound();

  const movieId = Number(id);
  const catalogEntry = findCatalogEntry('movie', movieId);
  const reviewEntry = getReview(movieId);
  const relatedArticles = getPostsForMovie(movieId);
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : null;
  const trailer = movie.videos?.results?.find(
    (v: any) => v.site === 'YouTube' && v.type === 'Trailer'
  );
  const cast = movie.credits?.cast?.slice(0, 8) ?? [];
  const pageUrl = `${SITE.url}/movies/${movieId}`;

  const movieJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    image: IMG.poster(movie.poster_path, 'w500'),
    dateCreated: movie.release_date,
    genre: movie.genres?.map((g: any) => g.name),

  };

  const faqJsonLd = reviewEntry
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: reviewEntry.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      }
    : null;

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(movieJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <div className="relative">
        {movie.backdrop_path && (
          <div className="absolute inset-0 h-96 overflow-hidden">
            <SafeImage src={IMG.backdrop(movie.backdrop_path)} alt="" fill sizes="100vw" className="object-cover opacity-25" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/90 to-ink/40" />
          </div>
        )}

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 grid md:grid-cols-[280px_1fr] gap-8">
          <div className="glass-card rounded-xl overflow-hidden aspect-[2/3] relative shrink-0 w-full max-w-[280px]">
            <SafeImage fallbackSrc="/placeholder-poster.svg" src={IMG.poster(movie.poster_path)} alt={movie.title} fill sizes="(max-width: 767px) min(280px, 80vw), 280px" className="object-cover" />
          </div>

          <div>
            <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-2">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm font-mono text-slate-soft mb-6">
              {year && <span>{year}</span>}
              {movie.runtime ? <span>· {movie.runtime} min</span> : null}
              {movie.vote_average ? (
                <span className="text-gold">TMDB rating · ★ {movie.vote_average.toFixed(1)}</span>
              ) : null}
              {movie.genres?.length ? (
                <span>· {movie.genres.map((g: any) => g.name).join(', ')}</span>
              ) : null}
            </div>

            <p className="text-bone/80 leading-relaxed max-w-2xl mb-8">{movie.overview}</p>

            <div className="flex flex-wrap gap-4 mb-3">
              {catalogEntry ? (
                <a
                  href={catalogEntry.archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold text-ink px-6 py-3 font-medium hover:bg-gold-light transition-colors"
                >
                  View archive record
                </a>
              ) : null}
              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 font-medium hover:border-gold transition-colors"
                >
                  Watch Trailer
                </a>
              )}
              <WatchlistButton
                id={movieId}
                mediaType="movie"
                title={movie.title}
                posterPath={movie.poster_path}
              />
            </div>
            {catalogEntry && (
              <p className="max-w-2xl text-xs leading-relaxed text-slate-soft mb-6">
                This opens an external Internet Archive item page, not a MovieNest-hosted download.
                Internet Archive says it cannot guarantee the copyright status of items in its collections.
                Check the exact file and the law that applies in your country before downloading or reusing it.
              </p>
            )}
            {!catalogEntry && (
              <p className="max-w-2xl text-xs leading-relaxed text-slate-soft mb-6">
                MovieNest does not provide a download or streaming link for this title. Check licensed viewing services available in your region.
              </p>
            )}

            <div className="mb-10">
              <ShareButtons url={pageUrl} title={movie.title} />
            </div>

            {cast.length > 0 && (
              <div>
                <h2 className="font-display text-xl tracking-wide mb-3">Cast</h2>
                <div className="flex flex-wrap gap-2">
                  {cast.map((c: any) => (
                    <span
                      key={c.id}
                      className="rounded-full bg-panel border border-gold/10 px-3 py-1 text-xs text-bone/70"
                    >
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {reviewEntry && (
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-12">
          <h2 className="font-display text-2xl sm:text-3xl tracking-wide mb-4 text-gold">
            Our Take
          </h2>
          <div className="space-y-4 text-bone/80 leading-relaxed">
            {reviewEntry.review.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <section className="mt-8 rounded-xl border border-gold/10 bg-panel/30 p-5">
            <h2 className="font-display text-xl tracking-wide mb-3 text-gold">
              Sources and Further Reading
            </h2>
            <ul className="space-y-2 text-sm">
              {reviewEntry.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bone/80 underline decoration-gold/40 underline-offset-4 hover:text-gold"
                  >
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-soft">
              These references support the film history and commentary above. They are not legal
              clearance for a particular film copy, restoration, soundtrack or archive upload.
              Copyright status can differ by country, including Nigeria.
            </p>
          </section>

          <h2 className="font-display text-2xl sm:text-3xl tracking-wide mt-10 mb-4 text-gold">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {reviewEntry.faqs.map((faq, i) => (
              <details key={i} className="glass-card rounded-lg p-4 group">
                <summary className="cursor-pointer font-medium text-bone list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-gold ml-4 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-bone/70 mt-3 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      )}

      {relatedArticles.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-12">
          <h2 className="font-display text-2xl sm:text-3xl tracking-wide mb-4 text-gold">
            MovieNest Guides and Analysis
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-card rounded-xl border border-gold/10 p-5 transition-colors hover:border-gold/40"
              >
                <h3 className="font-display text-xl tracking-wide text-bone">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bone/70">{post.description}</p>
                <span className="mt-4 inline-block text-xs font-medium text-gold">Read article</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {movie.similar?.results?.length > 0 && (
        <Shelf heading="Related Movies" items={movie.similar.results} fallbackMediaType="movie" />
      )}
    </div>
  );
}
