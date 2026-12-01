import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About MovieNest',
  description: 'Learn about MovieNest, its independent owner, editorial approach, movie discovery features and information sources.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-6">About MovieNest</h1>
      <div className="prose prose-invert prose-headings:font-display prose-headings:tracking-wide max-w-none text-bone/80 leading-relaxed space-y-6">
        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">Who We Are</h2>
          <p>
            MovieNest is an independently operated movie and television discovery and editorial website
            owned and managed by Prince Theophilus, an individual based in Nigeria. MovieNest is not
            presented as a registered company or incorporated legal entity.
          </p>
          <p>
            Our aim is to help readers discover films and television series, learn about entertainment
            releases, explore cast and production information, and make more informed viewing choices.
            The site brings together discovery tools and editorial material in one place.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">What You Can Find Here</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Movie and television discovery pages, including genres, trending titles and related recommendations.</li>
            <li>Editorial articles, reviews, explainers, viewing guides and entertainment news on our <Link href="/blog" className="text-gold">Blog</Link>.</li>
            <li>Movie and television information such as release details, synopses, cast and trailers where available.</li>
            <li>A browser-based <Link href="/watchlist" className="text-gold">watchlist</Link> that lets visitors keep a list on their own device without creating a MovieNest account.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">Editorial Standards</h2>
          <p>
            We aim to publish useful, original and reader-focused material. We seek to verify factual
            claims against reliable sources, distinguish confirmed announcements from rumours or
            speculation, and add explanation or analysis rather than simply repeating other publishers.
            Entertainment information can change; readers should check linked official sources for
            time-sensitive announcements.
          </p>
          <p>
            Reviews and commentary represent the views expressed by their author and are not statements
            made by film studios, distributors, performers or other rights holders. Where a story relies
            on developing reports, we aim to make that context clear and correct material errors when
            they are brought to our attention.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">Copyright and External Destinations</h2>
          <p>
            MovieNest does not claim ownership of films, television programmes, trailers, posters,
            photographs, logos or other third-party intellectual property merely because information
            about them appears on this website. Rights remain with their respective owners. We aim to
            use material only where we have permission, a licence, a valid legal basis or another
            applicable right to do so.
          </p>
          <p>
            Our Telegram channel is used to share updates and links that direct visitors back to the
            MovieNest website. It is not intended to distribute copies of films or television episodes.
            Links to external websites are provided for reference or convenience; visiting those
            destinations is subject to the third party's own terms and policies.
          </p>
          <p>
            Any external source linked from a title page should be assessed independently. A film's age,
            availability on an archive, or a label such as “public domain” does not by itself establish
            that every version or restoration is free of copyright restrictions in every country.
            Please report a suspected rights issue through our <Link href="/dmca" className="text-gold">Copyright Policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">Movie Data and TMDB Attribution</h2>
          <p>
            Movie and television metadata and images displayed on MovieNest are obtained in part from
            The Movie Database (TMDB). This product uses the TMDB API but is not endorsed or certified
            by TMDB. TMDB does not sponsor or endorse MovieNest.
          </p>
          <div className="flex flex-col gap-3 rounded-xl border border-gold/10 bg-panel/40 p-4 sm:flex-row sm:items-center">
            <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" aria-label="The Movie Database website">
              <img
                src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
                alt="The Movie Database (TMDB)"
                width="140"
                height="48"
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-sm">
              This product uses the TMDB API but is not endorsed or certified by TMDB.
              <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" className="ml-1 text-gold">Visit TMDB</a>.
              See TMDB's <a href="https://www.themoviedb.org/about/logos-attribution" target="_blank" rel="noopener noreferrer" className="text-gold">official logo and attribution guidelines</a>.
            </p>
          </div>
          <p>
            TMDB data and images are subject to TMDB's own terms, attribution rules and applicable
            licences. Our use of TMDB material is not a claim of ownership, and this notice does not
            replace any permission or commercial licence that may be required.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold">Contact and Policies</h2>
          <p>
            MovieNest is owned by Prince Theophilus. For editorial feedback, corrections, privacy
            requests, advertising enquiries or copyright concerns, please use our <Link href="/contact" className="text-gold">Contact page</Link>.{' '}
            You can also review our <Link href="/privacy" className="text-gold">Privacy Policy</Link>,{' '}
            <Link href="/cookies" className="text-gold"> Cookie Policy</Link> and <Link href="/terms" className="text-gold">Terms of Service</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
