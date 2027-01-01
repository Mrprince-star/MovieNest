import { cache } from 'react';
import type { ArticleImage, BlogPost } from '@/lib/blog';
import { getMovieArtwork } from '@/lib/tmdb';

const resolveMovie = cache(getMovieArtwork);

export async function resolveArticleArtwork(post: BlogPost): Promise<ArticleImage | undefined> {
  if (!post.tmdbArtwork) return post.coverImage;
  const { title, year, movieId } = post.tmdbArtwork;
  const artwork = await resolveMovie(title, year, movieId);
  if (!artwork) return post.coverImage;
  return {
    src: artwork.src,
    alt: title + ' (' + year + ') film artwork',
    caption: 'Film artwork via TMDB.',
    sourceUrl: 'https://www.themoviedb.org/movie/' + artwork.id,
    fallbackSrc: artwork.poster && artwork.poster !== artwork.src ? artwork.poster : undefined,
  };
}
