import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config';
import { REVIEWS } from '@/lib/reviews';
import { BLOG_PAGE_SIZE, getAllPosts, getCategories, getTags, getArchives, MIN_INDEXABLE_ARCHIVE_POSTS } from '@/lib/blog';

export const revalidate = 3600;

function getAdditionalPageRoutes(path: string, postCount: number, lastModified?: Date): MetadataRoute.Sitemap {
  const totalPages = Math.ceil(postCount / BLOG_PAGE_SIZE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    url: `${SITE.url}${path}?page=${index + 2}`,
    ...(lastModified ? { lastModified } : {}),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Omit lastModified where the site has no reliable content-change date.
  const staticRoutes = ['', '/movies', '/tv', '/genres', '/blog', '/about', '/contact', '/privacy', '/terms', '/dmca'].map(
    (path) => ({ url: `${SITE.url}${path}` })
  );

  // Only movie detail pages with MovieNest-authored reviews are indexable.
  // TV detail pages and other TMDB-only movie pages are noindex, so keep
  // them out of the sitemap rather than sending conflicting indexing signals.
  const reviewedMovieRoutes: MetadataRoute.Sitemap = Object.keys(REVIEWS).map((id) => ({
    url: `${SITE.url}/movies/${id}`,
  }));

  const posts = getAllPosts();
  const blogRoutes = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate ?? post.publishedDate),
  }));

  const latestUpdate = (matchingPosts: typeof posts) =>
    new Date(Math.max(...matchingPosts.map((post) => new Date(post.updatedDate ?? post.publishedDate).getTime())));

  const categoryRoutes = getCategories()
    .filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS)
    .flatMap((item) => {
      const matchingPosts = posts.filter((post) => post.category === item.name);
      const lastModified = latestUpdate(matchingPosts);
      const path = `/blog/category/${item.slug}`;
      return [
        { url: `${SITE.url}${path}`, lastModified },
        ...getAdditionalPageRoutes(path, matchingPosts.length, lastModified),
      ];
    });

  const tagRoutes = getTags()
    .filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS)
    .flatMap((item) => {
      const matchingPosts = posts.filter((post) => post.tags.includes(item.name));
      const lastModified = latestUpdate(matchingPosts);
      const path = `/blog/tag/${item.slug}`;
      return [
        { url: `${SITE.url}${path}`, lastModified },
        ...getAdditionalPageRoutes(path, matchingPosts.length, lastModified),
      ];
    });

  const archiveRoutes = getArchives().flatMap((item) => {
    const matchingPosts = posts.filter((post) => {
      const date = new Date(post.publishedDate);
      return date.getUTCFullYear() === Number(item.year) && date.getUTCMonth() + 1 === Number(item.month);
    });
    const lastModified = latestUpdate(matchingPosts);
    const path = `/blog/archive/${item.year}/${item.month}`;
    return [
      { url: `${SITE.url}${path}`, lastModified },
      ...getAdditionalPageRoutes(path, matchingPosts.length, lastModified),
    ];
  });

  const blogPaginationRoutes = getAdditionalPageRoutes('/blog', posts.length);

  return [
    ...staticRoutes,
    ...reviewedMovieRoutes,
    ...blogRoutes,
    ...blogPaginationRoutes,
    ...categoryRoutes,
    ...tagRoutes,
    ...archiveRoutes,
  ];
}
