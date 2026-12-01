import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config';
import { GENRE_LIST, getPopular, getTrending } from '@/lib/tmdb';
import { getAllPosts, getCategories, getTags, getArchives } from '@/lib/blog';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ['', '/movies', '/tv', '/genres', '/blog', '/about', '/contact', '/privacy', '/terms', '/dmca'].map(
    (path) => ({ url: `${SITE.url}${path}`, lastModified: new Date() })
  );

  const genreRoutes = GENRE_LIST.map((g) => ({
    url: `${SITE.url}/genres/${g.id}`,
    lastModified: new Date(),
  }));

  const [trending, popularMovies, popularTV] = await Promise.all([
    getTrending('all'),
    getPopular('movie'),
    getPopular('tv'),
  ]);

  const seenMovies = new Set<number>();
  const seenTV = new Set<number>();
  const titleRoutes: MetadataRoute.Sitemap = [];

  const addMovie = (id: number) => {
    if (seenMovies.has(id)) return;
    seenMovies.add(id);
    titleRoutes.push({ url: `${SITE.url}/movies/${id}`, lastModified: new Date() });
  };

  const addTV = (id: number) => {
    if (seenTV.has(id)) return;
    seenTV.add(id);
    titleRoutes.push({ url: `${SITE.url}/tv/${id}`, lastModified: new Date() });
  };

  for (const item of trending) {
    if (item.media_type === 'movie') addMovie(item.id);
    else if (item.media_type === 'tv') addTV(item.id);
  }
  for (const movie of popularMovies) addMovie(movie.id);
  for (const show of popularTV) addTV(show.id);

  const posts = getAllPosts();
  const blogRoutes = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate ?? post.publishedDate),
  }));

  const categoryRoutes = getCategories().map((item) => ({
    url: `${SITE.url}/blog/category/${item.slug}`,
    lastModified: new Date(),
  }));

  const tagRoutes = getTags().map((item) => ({
    url: `${SITE.url}/blog/tag/${item.slug}`,
    lastModified: new Date(),
  }));

  const archiveRoutes = getArchives().map((item) => ({
    url: `${SITE.url}/blog/archive/${item.year}/${item.month}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...genreRoutes, ...titleRoutes, ...blogRoutes, ...categoryRoutes, ...tagRoutes, ...archiveRoutes];
}
