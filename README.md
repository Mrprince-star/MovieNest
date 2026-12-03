# MovieNest

MovieNest is a movie and entertainment website featuring film discovery, original movie reviews, editorial articles, viewing guides, and entertainment updates.

**Website:** https://movienest.faithfulbiz.com.ng/

## About the project

MovieNest combines movie and television discovery with original editorial content. The project is built with Next.js and uses MDX for publishing articles and reviews directly alongside the application code.

The public website is designed to provide readers with useful film information, thoughtful reviews, and clearly sourced editorial coverage.

## Features

- Movie and television discovery pages.
- Original movie reviews and editorial articles.
- Blog archives and paginated article listings.
- Related reading and contextual internal links.
- Search engine metadata, structured data, robots rules, and XML sitemap.
- Responsive layouts for desktop and mobile devices.
- Content integrity checks for editorial publishing.

## Technology

- [Next.js](https://nextjs.org/) 15
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [MDX](https://mdxjs.com/) for article content
- [Tailwind CSS](https://tailwindcss.com/)
- [TMDB](https://www.themoviedb.org/) for movie and television data

## Project structure

| Path | Purpose |
| --- | --- |
| `app/` | Next.js routes, pages, metadata, and route handlers |
| `components/` | Reusable interface components |
| `content/` | MDX articles and editorial content |
| `lib/` | Shared data, content utilities, and application logic |
| `public/` | Static assets, images, and sitemap stylesheet |
| `scripts/` | Content and repository validation scripts |

## Run locally

### Requirements

- Node.js with npm.
- Git.

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Mrprince-star/MovieNest.git
   cd MovieNest
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

If the application requires environment variables for a particular integration, configure them using the project's deployment settings or a local `.env.local` file. Do not commit secrets or API credentials.

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server after building |
| `npm run check:no-em-dash` | Check project content for prohibited em dash characters |
| `npm run check:blog` | Validate blog content and pagination integrity |

## Content and contributions

MovieNest's editorial content is maintained in the repository. When contributing:

- Keep articles accurate, original, useful, and properly sourced.
- Credit images and other third-party material appropriately.
- Preserve existing public URLs unless a URL change has been deliberately reviewed.
- Run the relevant content checks and production build before submitting changes.
- Never commit API keys, passwords, tokens, or other secrets.

For substantial changes, open a pull request so the changes can be reviewed before they are merged.

## Data, trademarks, and attribution

MovieNest uses TMDB data and services for movie and television information. MovieNest is not endorsed, certified, or otherwise approved by TMDB.

TMDB name, logo, data, and API usage remain subject to TMDB's applicable terms, attribution requirements, and licensing conditions. See [TMDB](https://www.themoviedb.org/) for details.

Movie titles, names, trademarks, and other third-party materials belong to their respective owners.

## Disclaimer

MovieNest is an independent editorial and movie-discovery project. Information, release details, availability, and other entertainment data may change. Readers should confirm time-sensitive details with the relevant studios, distributors, or streaming services.

---

For website enquiries, use the contact information published on the [MovieNest website](https://movienest.faithfulbiz.com.ng/).
