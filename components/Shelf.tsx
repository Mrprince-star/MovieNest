import Link from 'next/link';
import MovieCard from '@/components/MovieCard';

type Item = {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  media_type?: 'movie' | 'tv';
};

type Props = {
  id?: string;
  heading: string;
  items: Item[];
  seeAllHref?: string;
  fallbackMediaType?: 'movie' | 'tv';
};

export default function Shelf({ id, heading, items, seeAllHref, fallbackMediaType = 'movie' }: Props) {
  if (!items?.length) return null;
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-2xl tracking-wide sm:text-3xl">{heading}</h2>
        {seeAllHref && (
          <Link href={seeAllHref} className="section-link shrink-0">
            See all <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6">
        {items.slice(0, 12).map((item) => (
          <MovieCard
            key={item.id}
            id={item.id}
            title={item.title ?? item.name ?? 'Untitled'}
            posterPath={item.poster_path}
            date={item.release_date ?? item.first_air_date}
            rating={item.vote_average}
            mediaType={item.media_type ?? fallbackMediaType}
          />
        ))}
      </div>
    </section>
  );
}
