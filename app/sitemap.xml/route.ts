import { getSitemapEntries } from '@/lib/sitemap';

export const revalidate = 3600;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(): Promise<Response> {
  const urls = getSitemapEntries().map(({ url, lastModified }) => [
    '  <url>',
    `    <loc>${escapeXml(url)}</loc>`,
    ...(lastModified && !Number.isNaN(lastModified.getTime())
      ? [`    <lastmod>${lastModified.toISOString()}</lastmod>`]
      : []),
    '  </url>',
  ].join('\n')).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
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
