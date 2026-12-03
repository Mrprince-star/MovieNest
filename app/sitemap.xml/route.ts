import { SITE } from '@/lib/config';
import {
  BLOG_PAGE_SIZE,
  getAllPosts,
  getCategories,
  getTags,
  MIN_INDEXABLE_ARCHIVE_POSTS,
} from '@/lib/blog';
import { REVIEWS } from '@/lib/reviews';

export const revalidate = 3600;

type SitemapEntry = {
  url: string;
  lastModified?: Date;
};

function getAdditionalPageRoutes(path: string, postCount: number, lastModified?: Date): SitemapEntry[] {
  const totalPages = Math.ceil(postCount / BLOG_PAGE_SIZE);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    url: `${SITE.url}${path}?page=${index + 2}`,
    ...(lastModified ? { lastModified } : {}),
  }));
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(): Promise<Response> {
  // Keep this URL set aligned with the site's indexability rules.
  const staticRoutes: SitemapEntry[] = [
    '', '/movies', '/tv', '/genres', '/blog', '/about', '/contact',
    '/privacy', '/terms', '/dmca',
  ].map((path) => ({ url: `${SITE.url}${path}` }));

  const reviewedMovieRoutes: SitemapEntry[] = Object.keys(REVIEWS).map((id) => ({
    url: `${SITE.url}/movies/${id}`,
  }));

  const posts = getAllPosts();
  const blogRoutes: SitemapEntry[] = posts.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedDate ?? post.publishedDate),
  }));

  const latestUpdate = (matchingPosts: typeof posts) =>
    matchingPosts.length
      ? new Date(Math.max(...matchingPosts.map((post) => new Date(post.updatedDate ?? post.publishedDate).getTime())))
      : undefined;

  const categoryRoutes = getCategories()
    .filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS)
    .flatMap((item) => {
      const matchingPosts = posts.filter((post) => post.category === item.name);
      const lastModified = latestUpdate(matchingPosts);
      const path = `/blog/category/${item.slug}`;
      return [
        { url: `${SITE.url}${path}`, ...(lastModified ? { lastModified } : {}) },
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
        { url: `${SITE.url}${path}`, ...(lastModified ? { lastModified } : {}) },
        ...getAdditionalPageRoutes(path, matchingPosts.length, lastModified),
      ];
    });

  const entries = [
    ...staticRoutes,
    ...reviewedMovieRoutes,
    ...blogRoutes,
    ...getAdditionalPageRoutes('/blog', posts.length),
    ...categoryRoutes,
    ...tagRoutes,
  ];

  const urls = entries.map(({ url, lastModified }) => [
    '  <url>',
    `    <loc>${escapeXml(url)}</loc>`,
    ...(lastModified && !Number.isNaN(lastModified.getTime())
      ? [`    <lastmod>${lastModified.toISOString()}</lastmod>`]
      : []),
    '  </url>',
  ].join('\n')).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
