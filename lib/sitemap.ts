import { SITE } from '@/lib/config';
import { AUTHOR } from '@/lib/author';
import { BLOG_PAGE_SIZE, getAllPosts, getCategories, getTags, MIN_INDEXABLE_ARCHIVE_POSTS } from '@/lib/blog';
import { REVIEWS } from '@/lib/reviews';

export type SitemapEntry = {
  path: string;
  label: string;
  lastModified?: Date;
};
export type SitemapGroup = { title: string; entries: SitemapEntry[] };

const reviewTitles: Record<number, string> = {
  426: 'Nosferatu (1922)',
  738: 'Metropolis (1927)',
  963: 'Night of the Living Dead (1968)',
  3085: 'His Girl Friday (1940)',
  4808: 'Charade (1963)',
  961: 'The General (1926)',
  20367: 'Detour (1945)',
  775: 'A Trip to the Moon (1902)',
  964: 'The Phantom of the Opera (1925)',
};

function pagination(path: string, label: string, count: number, lastModified?: Date): SitemapEntry[] {
  return Array.from({ length: Math.max(0, Math.ceil(count / BLOG_PAGE_SIZE) - 1) }, (_, i) => ({
    path: `${path}?page=${i + 2}`,
    label: `${label}: Page ${i + 2}`,
    lastModified,
  }));
}

export function getSitemapGroups(): SitemapGroup[] {
  const posts = getAllPosts();
  const latestUpdate = (matchingPosts: typeof posts) =>
    matchingPosts.length
      ? new Date(Math.max(...matchingPosts.map((post) => new Date(post.updatedDate ?? post.publishedDate).getTime())))
      : undefined;

  const categories = getCategories()
    .filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS)
    .flatMap((item) => {
      const matchingPosts = posts.filter((post) => post.category === item.name);
      const path = `/blog/category/${item.slug}`;
      const label = item.name;
      const lastModified = latestUpdate(matchingPosts);
      return [{ path, label, lastModified }, ...pagination(path, label, matchingPosts.length, lastModified)];
    });

  const tags = getTags()
    .filter((item) => item.count >= MIN_INDEXABLE_ARCHIVE_POSTS)
    .flatMap((item) => {
      const matchingPosts = posts.filter((post) => post.tags.includes(item.name));
      const path = `/blog/tag/${item.slug}`;
      const label = `Tag: ${item.name}`;
      const lastModified = latestUpdate(matchingPosts);
      return [{ path, label, lastModified }, ...pagination(path, label, matchingPosts.length, lastModified)];
    });

  return [
    { title: 'Explore MovieNest', entries: [
      { path: '/', label: 'Home' },
      { path: '/movies', label: 'Movies' },
      { path: '/tv', label: 'TV series' },
      { path: '/genres', label: 'Genres' },
      { path: '/blog', label: 'Blog' },
      { path: '/sitemap', label: 'Sitemap' },
    ] },
    { title: 'Editorial articles', entries: posts.map((post) => ({
      path: `/blog/${post.slug}`,
      label: post.title,
      lastModified: new Date(post.updatedDate ?? post.publishedDate),
    })) },
    { title: 'Movie reviews', entries: Object.keys(REVIEWS).map((id) => ({
      path: `/movies/${id}`,
      label: reviewTitles[Number(id)] ?? `Movie review (${id})`,
    })) },
    { title: 'Blog archives', entries: [
      ...pagination('/blog', 'Blog', posts.length),
      ...categories,
      ...tags,
    ] },
    { title: 'About and policies', entries: [
      { path: '/about', label: 'About MovieNest' },
      { path: '/contact', label: 'Contact' },
      { path: AUTHOR.profilePath, label: 'Author profile' },
      { path: '/privacy', label: 'Privacy policy' },
      { path: '/cookies', label: 'Cookie policy' },
      { path: '/terms', label: 'Terms of service' },
      { path: '/dmca', label: 'Copyright and takedown' },
    ] },
  ].filter((group) => group.entries.length > 0);
}

export function getSitemapEntries() {
  return getSitemapGroups().flatMap((group) => group.entries.map((entry) => ({
    ...entry,
    url: new URL(entry.path, SITE.url).href,
  })));
}
