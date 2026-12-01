import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config';
import { GENRE_LIST, getPopular, getTrending } from '@/lib/tmdb';
import { getAllPosts, getCategories, getTags, getArchives, MIN_INDEXABLE_ARCHIVE_POSTS } from '@/lib/blog';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Omit lastModified where the site has no reliable content-change date.
  const staticRoutes = ['', '/movies', '/tv', '/genres', '/blog', '/about', '/contact', '/privacy', '/terms', '/dmca'].map(
    (path) => ({ url: `${SITE.url}${path}` })
  );

  const genreRoutes = GENRE_LIST.map((g) => ({
    url: `${SITE.url}/genres/${g.id}`,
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
    titleRoutes.push({ url: `${SITE.url}/movies/${id}` });
  };

  const addTV = (id: number) => {
    if (seenTV.has(id)) return;
    seenTV.add(id);
    titleRoutes.push({ url: `${SITE.url}/tv/${id}` });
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

  const latestUpdate = (matchingPosts: typeof posts) =>
    new Date(Math.max(...matchingPosts.map((post) => new Date(post.updatedDate ?? post.publishedDate).getTime())));

  const categoryRoutes = getCategories().filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS).map((item) => {
    const matchingPosts = posts.filter((post) => post.category === item.name);
    return {
      url: `${SITE.url}/blog/category/${item.slug}`,
      lastModified: latestUpdate(matchingPosts),
    };
  });

  const tagRoutes = getTags().filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS).map((item) => {
    const matchingPosts = posts.filter((post) => post.tags.includes(item.name));
    return {
      url: `${SITE.url}/blog/tag/${item.slug}`,
      lastModified: latestUpdate(matchingPosts),
    };
  });

  const archiveRoutes = getArchives().map((item) => {
    const matchingPosts = posts.filter((post) => {
      const date = new Date(post.publishedDate);
      return date.getUTCFullYear() === Number(item.year) && date.getUTCMonth() + 1 === Number(item.month);
    });
    return {
      url: `${SITE.url}/blog/archive/${item.year}/${item.month}`,
      lastModified: latestUpdate(matchingPosts),
    };
  });

  return [...staticRoutes, ...genreRoutes, ...titleRoutes, ...blogRoutes, ...categoryRoutes, ...tagRoutes, ...archiveRoutes];
}
