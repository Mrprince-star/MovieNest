const withMDX = require('@next/mdx')({
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cms-corp.paramount.com', pathname: '/sites/g/files/dxjhpe411/files/CorpDotCom/News/**' },
      { protocol: 'https', hostname: 'www.dunemovie.com', pathname: '/toolkit/media/official_art/**' },
      { protocol: 'https', hostname: 'image.tmdb.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
    ],
  },
};

module.exports = withMDX(nextConfig);
