import type { Metadata } from 'next';
import Link from 'next/link';
import MovieCard from '@/components/MovieCard';
import { getPopular } from '@/lib/tmdb';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'TV Series',
  description: 'Explore popular television series, cast details, trailers and selected MovieNest entertainment guides.',
  alternates: {
    canonical: '/tv',
  },
};

export default async function TVPage() {
  const popular = await getPopular('tv');

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8 max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-3">TV Series</h1>
        <p className="text-bone/70 leading-relaxed">
          Discover popular television series, explore cast and series information, and watch official trailers where available. MovieNest adds original editorial coverage through selected entertainment guides. We do not host or distribute TV episodes.
        </p>
        <Link href="/blog" className="mt-4 inline-flex text-sm font-medium text-gold hover:text-gold-light">
          Explore MovieNest articles and guides
        </Link>
      </header>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {popular.map((t: any) => (
          <MovieCard
            key={t.id}
            id={t.id}
            title={t.name}
            posterPath={t.poster_path}
            date={t.first_air_date}
            rating={t.vote_average}
            mediaType="tv"
          />
        ))}
      </div>
    </div>
  );
}
