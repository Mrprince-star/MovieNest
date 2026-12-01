import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Learn how ${SITE.name} collects, uses, stores and shares information when you visit the website.`,
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-2">Privacy Policy</h1>
      <p className="text-slate-soft font-mono text-sm mb-8">Effective date: December 1, 2026 · Last reviewed: December 1, 2026</p>

      <div className="prose prose-invert max-w-none text-bone/80 leading-relaxed space-y-6">
        <p>
          This Privacy Policy explains how MovieNest (“MovieNest”, “we”, “us” or “our”) handles
          information when you visit or interact with movienest.faithfulbiz.com.ng. MovieNest is
          independently operated by Prince Theophilus, an individual based in Nigeria. It is not
          presented as a registered company.
        </p>
        <p>
          This policy is intended to explain our current website practices in a clear way to visitors
          in Nigeria and elsewhere. Privacy rights and legal requirements differ by country. Where
          applicable law gives you additional rights, those rights are not intended to be limited by
          this policy.
        </p>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">1. Information We Collect</h2>
          <p>
            You can browse most of MovieNest without creating an account. We do not currently provide
            visitor account registration in the website features reviewed for this policy. Depending
            on how you use the site, information may include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Contact information:</strong> your name, email address, selected subject and message when you submit the contact form.</li>
            <li><strong>Technical and usage information:</strong> information such as IP address, browser and device characteristics, approximate location derived from network information, pages viewed, referral information, timestamps and interactions. Analytics providers may collect some of this information.</li>
            <li><strong>Watchlist information:</strong> titles you choose to save are stored in local storage in your browser on your device. The feature does not require a MovieNest account and the list is not designed to sync between devices.</li>
            <li><strong>Cookie and consent preferences:</strong> your optional analytics choice and the time it was saved, stored in your browser's local storage so the site can remember your decision.</li>
            <li><strong>Cookie and similar technology information:</strong> identifiers stored by analytics or other technologies, where those technologies are enabled and permitted.</li>
          </ul>
          <p>
            Please do not submit sensitive personal information through the contact form unless it is
            necessary for a specific lawful request. We do not intentionally ask for passwords,
            payment card numbers or government identification numbers through that form.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">2. How We Use Information</h2>
          <p>Information may be used, as appropriate, to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>operate, secure, troubleshoot and maintain the website;</li>
            <li>respond to questions, correction requests, privacy enquiries and copyright reports;</li>
            <li>understand general website traffic and improve content, navigation and performance;</li>
            <li>remember a watchlist or other preferences on the device where you use the site;</li>
            <li>detect abuse, spam, security incidents or activity that may harm visitors or the website;</li>
            <li>comply with legal obligations and protect or exercise legal rights; and</li>
            <li>if advertising is introduced, support the delivery, measurement, frequency control and fraud prevention of advertisements in accordance with applicable law and the choices presented to you.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">3. Google Analytics</h2>
          <p>
            MovieNest uses Google Analytics 4 to understand how visitors find and use the site. The
            Google Analytics tag is not loaded when you first visit. The site sets Google's Consent
            Mode defaults to denied and loads the Analytics tag only after you choose to allow
            analytics in the cookie preference panel. If you later withdraw that choice, MovieNest
            updates the consent state and disables further Analytics collection.
          </p>
          <p>
            When enabled with your permission, Google Analytics may process online identifiers,
            device and browser details, approximate location, page views and interactions, and may use
            cookies or similar technologies. You can change your choice at any time using Cookie
            Settings in the footer. You can also use browser controls. More information is available
            in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-gold">Google's Privacy Policy</a>
            and <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-gold">Google Analytics opt-out browser add-on</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">4. Contact Form and Formspree</h2>
          <p>
            The contact form is processed by Formspree. When you submit it, the information you enter
            (including your name, email address, subject and message), together with technical
            information that may accompany a form submission, is transmitted to Formspree and made
            available to us so we can respond, investigate or keep an appropriate record.
          </p>
          <p>
            Formspree acts as a third-party service provider and handles information under its own
            privacy terms. Information may be processed or stored in countries other than your own.
            Review <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-gold">Formspree's Privacy Policy</a> for details. Do not use the form to send confidential information that is not needed to handle your request.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">5. Watchlist and Local Storage</h2>
          <p>
            The watchlist feature uses your browser's local storage to save the movie or television
            titles you choose. This data normally remains in the browser profile on your device until
            you remove the items or clear the site's stored data. It is not a cloud account and may be
            lost if you clear browser data, use a different browser or change devices.
          </p>
          <p>
            You can remove saved items through the watchlist feature or clear MovieNest site data in
            your browser settings. Local storage is separate from cookies, but privacy laws and
            consent rules may apply to similar storage technologies in some locations.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">6. Advertising and Google AdSense</h2>
          <p>
            At the time this policy was reviewed, MovieNest does not load an active Google AdSense
            ad-serving script or another advertising tag. The website has an ads.txt file, but that
            file alone does not mean advertisements are being served. The cookie preference panel
            currently does not enable advertising cookies or advertising personalisation.
          </p>
          <p>
            If Google AdSense or another advertising provider is used, that provider may use cookies,
            local storage, web beacons, IP addresses or similar technologies to serve, personalise
            where permitted, limit, measure and protect advertising. Depending on your location and
            choices, information may be used to show personalised or non-personalised ads and to
            measure ad performance. Third-party vendors may process information in accordance with
            their own privacy policies.
          </p>
          <p>
            Before we activate Google AdSense or another advertising service, we will update this
            policy and implement the consent and privacy controls required for the service and the
            visitor's location. In particular, Google requires publishers serving personalised ads
            to users in the EEA, United Kingdom and Switzerland to use a Google-certified consent
            management platform integrated with the IAB Transparency and Consent Framework. Other
            consent and disclosure duties may still apply to non-personalised advertising under local law. The current MovieNest preference panel is for the site's existing Analytics
            opt-in; it is not represented as a Google-certified advertising CMP. See our
            <Link href="/cookies" className="text-gold"> Cookie Policy</Link> for more information.
          </p>
          <p>
            You can learn how Google uses information from sites and apps that use its services at
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-gold">How Google uses information from sites or apps that use its services</a>.{' '}
            Google advertising settings and controls may also be available through
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-gold">My Ad Center</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">7. Movie Data, Images and External Links</h2>
          <p>
            Movie and television metadata and images are obtained in part from The Movie Database
            (TMDB). When your browser requests content from third-party services, those services may
            receive technical information such as your IP address and browser details. MovieNest does
            not control the privacy practices of TMDB or other external websites.
          </p>
          <p>
            The site may link to YouTube, Telegram, Internet Archive and other third-party destinations.
            A link does not mean that MovieNest operates, controls or endorses the destination. When
            you follow an external link, the third party's privacy policy and terms apply to your
            interaction with that service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">8. How Information May Be Shared</h2>
          <p>
            We do not sell personal information as a standalone mailing list or customer database.
            Information may be shared with service providers that help operate the site (including
            analytics and form-processing providers), with advertising partners if advertising is
            enabled, when you ask us to share it, when required by law or valid legal process, or when
            reasonably necessary to protect users, the site or legal rights.
          </p>
          <p>
            Service providers may process information on systems located outside Nigeria or your
            country. International transfers are handled subject to applicable legal requirements and
            the relevant provider's safeguards and terms. We do not control the infrastructure or
            independent practices of third-party providers.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">9. Data Retention and Security</h2>
          <p>
            We keep contact messages and related records for as long as reasonably necessary to
            respond, handle follow-up, maintain appropriate business records, address disputes or
            meet legal obligations. Analytics information is subject to the retention settings and
            practices of the analytics provider. Watchlist data remains in your browser until removed
            or cleared by you.
          </p>
          <p>
            We use reasonable measures intended to protect information, but no website, transmission
            or storage system can be guaranteed to be completely secure. Please contact us promptly
            if you believe information submitted to MovieNest has been exposed or misused.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">10. Your Privacy Rights and Choices</h2>
          <p>
            Depending on where you live, you may have rights to request access to, correction of,
            deletion of, restriction of or objection to certain processing of your personal data.
            You may also have rights to withdraw consent, request portability, or complain to a
            relevant data protection regulator. These rights are subject to applicable law and
            exceptions.
          </p>
          <p>
            Visitors in Nigeria may have rights under the Nigeria Data Protection Act 2023 and
            applicable regulations. To make a request, email{' '}
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>{' '}
            with the subject “Privacy Request”. Please describe the request and provide enough
            information for us to locate the relevant interaction. We may need to verify your
            identity before acting. We will respond within the period required by applicable law.
          </p>
          <p>
            You can also manage browser cookies, clear local storage and use available advertising
            or analytics controls. Changing browser settings may affect site features. If you are
            dissatisfied with our handling of a privacy request, you may contact the competent
            data protection authority in your jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">11. Children's Privacy</h2>
          <p>
            MovieNest is a general-audience entertainment information website and is not designed
            to knowingly collect personal information from children in violation of applicable law.
            If you are a parent or guardian and believe a child has submitted personal information
            to us, contact us so we can review the request and take appropriate steps where required.
            Age-related rules differ by jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">12. Changes to This Policy</h2>
          <p>
            We may update this policy when our website features, service providers, advertising
            arrangements or legal obligations change. The effective date at the top indicates when
            this version took effect. Please review this page periodically.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">13. Contact the Website Owner</h2>
          <p>
            Privacy questions and requests should be directed to Prince Theophilus, owner of MovieNest,
            at{' '}<a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>{' '}or through our{' '}
            <Link href="/contact" className="text-gold">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
