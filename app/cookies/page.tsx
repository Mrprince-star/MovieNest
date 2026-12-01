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
          Prince Theophilus in Nigeria. This policy should be read together with our
          <Link href="/privacy" className="text-gold"> Privacy Policy</Link>.
        </p>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">1. What Are Cookies and Similar Technologies?</h2>
          <p>
            Cookies are small text files that websites may store in your browser. Similar technologies
            include local storage, pixels, tags, scripts and other identifiers that can store or access
            information on your device. They may support site functions, remember preferences, measure
            usage or support advertising.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">2. Technologies Used on MovieNest</h2>
          <p>
            The current website implementation includes Google Analytics 4 for audience measurement.
            Google Analytics may use cookies or similar technologies to collect information about
            visits, devices, pages and interactions. The exact identifiers and retention periods may
            depend on Google's service behaviour and the configuration in use.
          </p>
          <p>
            The MovieNest watchlist uses browser local storage to remember titles you save. This is
            not a login cookie or a server-side account. The information normally remains in the
            browser profile on your device until you remove it or clear the site's stored data.
          </p>
          <p>
            The website also loads content and links to third-party services, including TMDB and
            YouTube. If you visit or load content from a third party, that provider may use its own
            cookies or similar technologies under its own policies.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">3. Advertising Cookies</h2>
          <p>
            At the time of the last review, the website layout inspected for MovieNest includes
            Google Analytics but does not include an active Google AdSense ad-serving script.
            The presence of an ads.txt file does not itself mean ads are being served. If advertising
            is enabled in the future, advertising providers may use cookies or similar technologies
            to serve, measure, limit or personalise ads where permitted.
          </p>
          <p>
            Advertising technologies must be configured to respect consent and other legal
            requirements that apply to a visitor's location. In particular, Google requires publishers
            serving ads to users in the European Economic Area, United Kingdom and Switzerland to use
            a Google-certified consent management platform integrated with the IAB Transparency and
            Consent Framework for relevant consent requirements. This policy is not itself a consent
            management platform and does not record or transmit a consent signal.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">4. Your Choices</h2>
          <p>
            You can use your browser settings to block, restrict or delete cookies and clear website
            data, including local storage. Browser controls differ by browser and device. Blocking
            storage may affect analytics measurement and may remove your saved watchlist.
          </p>
          <p>
            If MovieNest introduces a consent banner or preference centre, its controls and choices
            will be described here. Do not assume that changing browser settings is equivalent to
            submitting a legally recognised advertising consent or opt-out signal in every jurisdiction.
          </p>
          <p>
            You can also review Google's information and advertising controls at
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-gold"> How Google uses information from sites or apps</a>
            and <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-gold">My Ad Center</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">5. Third-Party Cookies and Technologies</h2>
          <p>
            Third-party providers may set or access technologies when their services are used. Their
            practices are governed by their own policies, which may change. Relevant information is
            available in Google's <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold">Privacy Policy</a>,
            the <a href="https://www.themoviedb.org/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-gold">TMDB Privacy Policy</a>
            and the privacy policy of any external service you choose to visit.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">6. Changes and Contact</h2>
          <p>
            We may update this policy when site technologies, analytics settings, advertising
            arrangements or legal requirements change. The effective date above identifies the
            current version. Questions can be sent to
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold"> ${SITE.contactEmail}</a>
            or through our <Link href="/contact" className="text-gold">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
