import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: `How ${SITE.name} uses cookies, local storage and similar technologies.`,
  alternates: { canonical: '/cookies' },
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-2">Cookie Policy</h1>
      <p className="text-slate-soft font-mono text-sm mb-8">Effective date: December 1, 2026 · Last reviewed: December 1, 2026</p>

      <div className="prose prose-invert max-w-none text-bone/80 leading-relaxed space-y-6">
        <p>
          This Cookie Policy explains how MovieNest uses cookies, browser local storage and similar
          technologies on movienest.faithfulbiz.com.ng. MovieNest is independently operated by
          Prince Theophilus in Nigeria. Read this policy together with our
          <Link href="/privacy" className="text-gold"> Privacy Policy</Link>.
        </p>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">1. Cookies and Similar Technologies</h2>
          <p>
            Cookies are small text files that websites may store in your browser. Similar technologies
            include local storage, pixels, tags, scripts and other identifiers that can store or access
            information on your device. They may support essential site functions, remember
            preferences, measure usage or support advertising.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">2. Essential Site Storage</h2>
          <p>
            MovieNest uses browser local storage for two purposes. A consent preference record
            remembers whether you allowed optional Analytics and when you made that choice. The
            watchlist stores titles only when you choose to save them; it is a user-requested feature,
            not a cloud account, and it does not sync between devices. These records are stored in
            your browser and can be cleared through your browser's site-data controls.
          </p>
          <p>
            The consent record allows the site to remember your privacy choice. Watchlist storage is
            used when you deliberately use the watchlist feature. Your watchlist may be lost if you
            clear site data, change browser profiles or use another device.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">3. Analytics and Your Choice</h2>
          <p>
            MovieNest uses Google Analytics 4 for audience measurement. The Analytics tag is not
            loaded on your first visit. Google's Consent Mode defaults are set to denied, and the
            Analytics tag is loaded only after you actively allow Analytics in the MovieNest cookie
            preference panel. If you reject optional analytics, the Analytics tag is not loaded.
          </p>
          <p>
            If you later withdraw permission, MovieNest updates the Google consent state and disables
            further Analytics collection. Your choice is remembered in your browser for up to 180 days.
            You can change it at any time by selecting “Cookie Settings” in the website footer. If
            browser storage is unavailable or cleared, you may be asked to make a choice again.
          </p>
          <p>
            When enabled, Google Analytics may use cookies or similar technologies and process
            information such as device and browser details, approximate location, pages viewed and
            interactions. For details, read
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold">Google's Privacy Policy</a>{' '}
            and <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-gold">Google Analytics opt-out information</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">4. Advertising Technologies</h2>
          <p>
            At the time of this review, MovieNest does not load an active Google AdSense ad-serving
            script or another advertising tag. Advertising cookies and ad personalisation are
            therefore not enabled by the current consent panel. An ads.txt file does not itself
            deliver advertisements.
          </p>
          <p>
            Before advertising is activated, MovieNest will update its disclosures and implement
            the consent controls required by the advertising provider and applicable law. Google
            requires publishers serving personalised ads to users in the European Economic Area,
            United Kingdom and Switzerland to use a Google-certified consent management platform
            integrated with the IAB Transparency and Consent Framework. Other consent and disclosure
            duties may still apply to non-personalised advertising under local law.
            The current MovieNest preference panel manages the existing Analytics opt-in only; it is
            not a Google-certified advertising CMP.
          </p>
          <p>
            You can read Google's publisher requirements at
            <a href="https://support.google.com/adsense/answer/13554116" target="_blank" rel="noopener noreferrer" className="text-gold">Google AdSense consent management requirements</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">5. Third-Party Services</h2>
          <p>
            MovieNest requests movie and television images from TMDB's image service. Those requests
            may disclose technical information, such as your IP address and browser details, to the
            provider. MovieNest also links to third-party services such as YouTube and Telegram.
            Following an external link takes you to a service governed by that provider's own terms
            and privacy policy. We do not currently embed a YouTube video player on the movie and
            television detail pages.
          </p>
          <p>
            Relevant information is available in Google's
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold">Privacy Policy</a>{' '}
            and the <a href="https://www.themoviedb.org/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-gold">TMDB Privacy Policy</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">6. Managing Cookies and Local Storage</h2>
          <p>
            Use the Cookie Settings control in the footer to review or change your optional Analytics
            choice. You can also block or delete cookies and clear local storage through your browser
            settings. Browser controls differ by browser and device. Clearing local storage may
            remove your watchlist and saved consent choice. Blocking some storage may affect site
            features.
          </p>
          <p>
            A browser setting is not necessarily equivalent to every legally recognised consent or
            opt-out signal in every jurisdiction. If MovieNest adds advertising or other optional
            third-party technologies, this policy and the available preference controls will be
            updated before those technologies are enabled.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">7. Changes and Contact</h2>
          <p>
            We may update this policy when site technologies, analytics settings, advertising
            arrangements or legal requirements change. The effective date above identifies the
            current version. Questions can be sent to
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>{' '}
            or through our <Link href="/contact" className="text-gold">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
