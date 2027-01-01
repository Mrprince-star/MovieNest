# Domain and WordPress publishing preparation

The Next.js frontend remains the public website. Existing MDX articles and their URLs remain unchanged.

## Domain migration
Set NEXT_PUBLIC_SITE_URL to the final HTTPS origin in Vercel, without a path. Update DNS, verify canonical URLs, sitemap, robots, sharing metadata, privacy and cookie disclosures, external integrations and analytics. Configure old-host redirects if appropriate and verify before Search Console submission. Browser-local watchlists and consent do not transfer across origins.

## Future WordPress backend
Use a separate CMS host and WordPress REST API. Keep GitHub MDX as an independent publishing source. Map published WordPress posts to the existing article metadata model and public /blog/slug route. Introduce a server-only content adapter, sanitise HTML, reject draft/private posts, resolve slug collisions without replacing existing articles, preserve author identity, and integrate featured media credits, categories, tags, pagination, canonical URLs and both sitemaps. Allow only the actual CMS media host in the image configuration. Use cached requests and authenticated revalidation on publishing. Do not expose CMS credentials in public environment variables. Configure CMS indexing to avoid duplicate public content. Test the integration on a preview deployment before activating it. This is a plan, not an active WordPress integration.

For movie artwork, map the WordPress post's movie title, release year and optional TMDB movie ID to tmdbArtwork and use resolveArticleArtwork on the server. Keep the existing attribution and fallback pipeline. Do not expose the TMDB API key to browsers or WordPress public fields.
