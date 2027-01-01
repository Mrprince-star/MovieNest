const withMDX = require('@next/mdx')({
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'static.dc.com', pathname: '/2026-10/Clayface_ProdPage_Gallery_16x9_05.jpg' },
      { protocol: 'https', hostname: 'www.dunemovie.com', pathname: '/toolkit/media/official_art/**' },
      { protocol: 'https', hostname: 'image.tmdb.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
    ],
  },
};

module.exports = withMDX(nextConfig);
