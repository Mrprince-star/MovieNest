import type { Metadata } from 'next';
import Link from 'next/link';
import MovieCard from '@/components/MovieCard';
import { getPopular, getNowPlaying } from '@/lib/tmdb';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Movies',
  description: 'Explore popular and newly released films, cast details, trailers and selected original MovieNest reviews and viewing guides.',
  alternates: {
    canonical: '/movies',
  },
};

export default async function MoviesPage() {
  const [popular, nowPlaying] = await Promise.all([getPopular('movie'), getNowPlaying()]);
  const seen = new Set<number>();
  const combined = [...nowPlaying, ...popular].filter((m) => {
    if (seen.has(m.id)) return false;
    seen.add(m.id);
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8 max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-3">Movies</h1>
        <p className="text-bone/70 leading-relaxed">
          Explore films currently playing in cinemas alongside popular titles. MovieNest provides film discovery details, trailers and selected original reviews and viewing guides. We do not host or distribute movies.
        </p>
        <Link href="/blog" className="mt-4 inline-flex text-sm font-medium text-gold hover:text-gold-light">
          Explore MovieNest articles and guides
        </Link>
      </header>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {combined.map((m) => (
          <MovieCard
            key={m.id}
            id={m.id}
            title={m.title}
            posterPath={m.poster_path}
            date={m.release_date}
            rating={m.vote_average}
            mediaType="movie"
          />
        ))}
      </div>
    </div>
  );
}
