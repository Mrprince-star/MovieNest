import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms and conditions governing access to and use of ${SITE.name}.`,
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-2">Terms of Service</h1>
      <p className="text-slate-soft font-mono text-sm mb-8">Effective date: December 1, 2026 · Last reviewed: December 1, 2026</p>

      <div className="prose prose-invert max-w-none text-bone/80 leading-relaxed space-y-6">
        <p>
          These Terms of Service (“Terms”) apply to your access to and use of movienest.faithfulbiz.com.ng
          and its related pages and features (the “Website”). By using the Website, you agree to these
          Terms. If you do not agree, please do not use the Website.
        </p>
        <p>
          The Website is independently owned and operated by Prince Theophilus, an individual based
          in Nigeria. MovieNest is not represented as a registered company. “MovieNest”, “we”, “us”
          and “our” refer to the Website and its individual operator as appropriate.
        </p>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">1. Purpose and Scope</h2>
          <p>
            MovieNest provides movie and television discovery information, editorial articles,
            reviews, commentary, guides, recommendations and links to third-party resources. The
            Website is intended for general informational and entertainment purposes. It is not a
            film distributor, broadcaster or substitute for an authorised streaming or retail service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">2. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>use the Website in violation of any applicable law or another person's rights;</li>
            <li>attempt to gain unauthorised access to the Website, its hosting, accounts or systems;</li>
            <li>interfere with site operation, security, availability or other visitors' use;</li>
            <li>introduce malware, malicious code, automated abuse or harmful traffic;</li>
            <li>scrape, copy, republish or commercially exploit Website content in a way that infringes rights or breaches applicable terms; or</li>
            <li>misrepresent your identity or submit knowingly false, fraudulent or abusive reports.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">3. Intellectual Property</h2>
          <p>
            Original text, site design, branding and other material created for MovieNest are owned
            by the relevant rights holder or used with permission, except where stated otherwise.
            You may access and share links to public pages for personal, lawful purposes. You may not
            reproduce substantial portions, republish, sell or create derivative commercial works
            from MovieNest material without prior permission, unless an applicable law permits it.
          </p>
          <p>
            Film titles, character names, studio marks, posters, stills, trailers, cast photographs,
            metadata and other third-party materials may be protected by copyright, trademark or
            other rights. Those rights remain with their respective owners. Their appearance on the
            Website does not transfer ownership or grant you a licence.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">4. Movie Information and Accuracy</h2>
          <p>
            Entertainment information can change and third-party databases may contain errors,
            omissions or outdated details. We make reasonable efforts to improve accuracy but do not
            guarantee that every synopsis, cast listing, rating, release date, availability statement
            or other detail is complete, current or error-free. Verify important information with
            official studios, distributors, rights holders or other primary sources.
          </p>
          <p>
            Reviews, opinions and recommendations are editorial content, not guarantees about a
            film or programme. A rating or opinion is subjective and may not reflect your preferences.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">5. Third-Party Services and Links</h2>
          <p>
            The Website may link to external services, including TMDB, YouTube, Telegram and archive
            websites. These services are operated independently. We do not control their content,
            security, availability, privacy practices, terms or subsequent changes. A link is provided
            for information or convenience and does not necessarily imply endorsement, partnership
            or authorisation.
          </p>
          <p>
            You are responsible for reviewing the terms and policies of any third-party service you
            visit. Any transaction, download or other activity on a third-party website is between
            you and that provider, subject to applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">6. Copyright and Availability Links</h2>
          <p>
            MovieNest does not intend to host or distribute unauthorised copies of copyrighted films
            or television programmes. A link to an external source does not mean that MovieNest owns
            or controls the material at that destination. Copyright status and distribution rights
            can vary by country, version, restoration and other circumstances. A public-domain label
            or an external archive listing should not be treated as a universal legal determination.
          </p>
          <p>
            The MovieNest Telegram channel is used for announcements and links that direct visitors
            back to the Website; it is not intended to distribute copies of films or episodes. If you
            believe material or a link on MovieNest infringes your rights, use the procedure in our
            <Link href="/dmca" className="text-gold"> Copyright and Takedown Policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">7. Watchlist and Website Features</h2>
          <p>
            The watchlist is a convenience feature that stores selected titles in your browser's
            local storage. It is not an account, backup service or cross-device synchronisation
            service. You are responsible for your device and browser settings. Saved items may be
            lost if local site data is cleared or unavailable.
          </p>
          <p>
            We may modify, suspend or discontinue a feature where reasonably necessary, including
            for maintenance, security, technical or legal reasons.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">8. Advertising</h2>
          <p>
            MovieNest may display advertising or use advertising services in the future. Advertisements
            may be served by third-party providers and may be subject to separate privacy and consent
            choices. We do not guarantee the availability, accuracy or quality of third-party
            advertisers' products or services. An advertisement is not an endorsement by MovieNest.
          </p>
          <p>
            Do not click or interact with advertisements fraudulently, repeatedly or in a way intended
            to generate invalid traffic or artificial revenue.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">9. Disclaimer</h2>
          <p>
            To the extent permitted by applicable law, the Website and its content are provided on
            an “as is” and “as available” basis. We do not warrant uninterrupted access, error-free
            operation, completeness, suitability for a particular purpose or the availability of
            third-party services. Nothing in these Terms excludes a consumer right or other protection
            that cannot lawfully be excluded.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">10. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law, MovieNest and its individual operator will
            not be liable for indirect, incidental, special or consequential loss, loss of profits,
            loss of data, or harm arising from third-party websites or services. Nothing in these
            Terms limits liability where doing so would be unlawful, including liability that cannot
            legally be excluded or restricted under applicable consumer or other mandatory laws.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">11. Privacy</h2>
          <p>
            Your use of the Website is also subject to our <Link href="/privacy" className="text-gold">Privacy Policy</Link>{' '}
            and <Link href="/cookies" className="text-gold">Cookie Policy</Link>, which explain how
            information and storage technologies are handled.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">12. Changes to the Website or Terms</h2>
          <p>
            We may update, change or remove Website features and revise these Terms from time to time.
            The effective date above identifies the current version. Continued use after an updated
            version is published means you use the Website subject to the revised Terms, to the extent
            permitted by applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">13. Governing Law and Disputes</h2>
          <p>
            These Terms are intended to be interpreted in accordance with the laws of the Federal
            Republic of Nigeria, subject to any mandatory consumer protection or other laws that apply
            in the country where you reside. Nothing in this section removes a right to bring a claim
            before a court or authority where applicable law gives you that right.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">14. Contact</h2>
          <p>
            Questions about these Terms may be sent to Prince Theophilus at
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>{' '}
            or through our <Link href="/contact" className="text-gold">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
