import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Copyright and Takedown Policy',
  description: 'How to report copyright, trademark and other intellectual-property concerns to MovieNest.',
  alternates: { canonical: '/dmca' },
};

export default function DMCAPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-2">Copyright and Takedown Policy</h1>
      <p className="text-slate-soft font-mono text-sm mb-8">Effective date: December 1, 2026 · Last reviewed: December 1, 2026</p>

      <div className="prose prose-invert max-w-none text-bone/80 leading-relaxed space-y-6">
        <p>
          MovieNest respects intellectual-property rights and expects visitors and contributors to
          do the same. This policy explains how to contact the website owner about material or links
          that may infringe copyright, trademark or other rights. It is intended to provide a clear
          reporting process and does not replace the requirements of the law that applies to a particular claim.
        </p>
        <p>
          MovieNest is independently operated by Prince Theophilus, an individual based in Nigeria.
          It is not presented as a registered company.
        </p>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">1. Our Copyright Approach</h2>
          <p>
            MovieNest publishes original editorial material and movie or television discovery
            information. Third-party films, episodes, posters, photographs, trailers, logos and
            other protected material remain the property of their respective rights holders. We do
            not claim ownership of them simply by referring to or displaying information about them.
          </p>
          <p>
            Our Telegram channel shares updates and links that direct visitors back to the MovieNest
            website. It is not intended to host or distribute copies of copyrighted films or episodes.
            Where a page links to an external archive or other source, that link does not mean we own,
            host or control the destination material.
          </p>
          <p>
            Copyright status may differ by country and by version, restoration, soundtrack or other
            component. An item appearing on an archive website, or being described as public domain
            elsewhere, is not by itself conclusive proof that every relevant right has expired or that
            redistribution is lawful in every territory. We review credible rights concerns and may
            disable a link or remove material while a report is assessed.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">2. How to Submit a Copyright Notice</h2>
          <p>
            If you are a copyright owner or authorised representative and believe that content on
            MovieNest infringes your rights, email us at{' '}
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>{' '}
            with the subject “Copyright Notice”. Please include enough information for us to identify
            and assess the material:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your full name and, if applicable, the organisation you represent.</li>
            <li>Your contact email address and any other reasonable contact details.</li>
            <li>Identification of the copyrighted work or other right you believe has been infringed.</li>
            <li>The exact MovieNest URL(s) where the allegedly infringing material or link appears.</li>
            <li>An explanation of why you own or are authorised to enforce the relevant rights.</li>
            <li>A good-faith statement explaining why you believe the use is not authorised by the rights holder, its agent or the law.</li>
            <li>A statement that the information in your notice is accurate and, where required by law, that you are the rights holder or authorised to act on the rights holder's behalf.</li>
            <li>Your physical or electronic signature, where required by the applicable notice procedure.</li>
          </ul>
          <p>
            If the concern relates to a link to an external website, identify the MovieNest page
            containing that link and, if possible, the specific destination URL. We cannot directly
            remove material from a third-party service that we do not control, but we can review
            and take action on the MovieNest page or link.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">3. Review and Response</h2>
          <p>
            We review notices in good faith and may request additional information where a report is
            incomplete or the rights claim is unclear. Depending on the circumstances, we may remove
            or disable access to the identified material or link, restrict access while investigating,
            contact the person who submitted the material, or take another appropriate step.
          </p>
          <p>
            We aim to respond within a reasonable time. The time needed depends on the completeness
            and complexity of the report. A report does not automatically establish infringement;
            we may consider ownership, authorisation, applicable exceptions and other relevant facts.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">4. Counter-Notice or Dispute</h2>
          <p>
            If you believe material was removed or disabled because of a mistake or misidentification,
            contact us at the email above with the relevant URL, an explanation of the issue and
            supporting information. If a formal counter-notice process applies under the law governing
            the claim, we will consider a properly submitted notice in accordance with that law.
          </p>
          <p>
            Do not submit false, misleading or bad-faith notices. A person who knowingly makes
            materially false claims may face legal consequences under applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">5. Repeat or Serious Infringement</h2>
          <p>
            Where appropriate and supported by the facts, we may restrict or remove material
            associated with repeated or serious infringement and take reasonable steps to prevent
            recurrence. We assess reports individually and in accordance with applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">6. Important Information About the DMCA</h2>
          <p>
            The United States Digital Millennium Copyright Act (DMCA) may apply to certain online
            service providers and qualifying claims. MovieNest is operated from Nigeria, and this
            page does not claim that the operator has registered a designated DMCA agent with the
            United States Copyright Office or that every DMCA safe-harbour requirement is satisfied.
            Rights holders should provide the information required by the law applicable to their claim.
          </p>
          <p>
            This policy is an operational reporting procedure, not legal advice and not a waiver of
            any rights or defences available under applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl tracking-wide text-gold mb-2">7. Contact</h2>
          <p>
            Send copyright notices and related questions to{' '}
            <a href={`mailto:${SITE.contactEmail}`} className="text-gold">{SITE.contactEmail}</a>.{' '}
            You can also use the <Link href="/contact" className="text-gold">Contact page</Link> and select
            “Copyright / Takedown Notice”.
          </p>
        </section>
      </div>
    </div>
  );
}
