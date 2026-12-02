const withMDX = require('@next/mdx')({
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'image.tmdb.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/blog/where-to-watch-the-odyssey-obsession-avatar-aang-devils-mouth-2026',
        destination: '/blog/where-to-watch-six-2026-movies-at-home',
        permanent: true,
      },
      {
        source: '/blog/where-to-watch-spider-man-brand-new-day-supergirl-2026',
        destination: '/blog/where-to-watch-six-2026-movies-at-home',
        permanent: true,
      },
    ];
  },
};

module.exports = withMDX(nextConfig);
