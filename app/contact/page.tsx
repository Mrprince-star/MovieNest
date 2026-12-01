import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact MovieNest',
  description: 'Contact MovieNest owner Prince Theophilus for questions, corrections, privacy requests, advertising enquiries or copyright reports.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display text-4xl sm:text-5xl tracking-wide mb-4">Contact MovieNest</h1>
      <div className="text-bone/80 leading-relaxed space-y-4 mb-10">
        <p>
          MovieNest is independently operated by Prince Theophilus in Nigeria. We welcome genuine
          questions, corrections, suggestions and reports about material appearing on this website.
          Please choose the most relevant subject so your message can be reviewed appropriately.
        </p>
        <p>
          For copyright or intellectual-property complaints, please read our{' '}
          <Link href="/dmca" className="text-gold">Copyright and Takedown Policy</Link> before sending
          a report. For questions about personal information, see our{' '}
          <Link href="/privacy" className="text-gold">Privacy Policy</Link>.
        </p>
      </div>

      <form
        action={SITE.formspreeEndpoint}
        method="POST"
        className="glass-card rounded-xl p-6 sm:p-8 space-y-5 mb-10"
      >
        <div>
          <label htmlFor="name" className="block text-sm text-gold mb-2">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={120}
            placeholder="Your name"
            className="w-full rounded-lg bg-panel border border-gold/15 px-4 py-3 text-bone placeholder:text-slate-soft focus:outline-none focus:border-gold/60" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm text-gold mb-2">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254}
            placeholder="you@example.com"
            className="w-full rounded-lg bg-panel border border-gold/15 px-4 py-3 text-bone placeholder:text-slate-soft focus:outline-none focus:border-gold/60" />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm text-gold mb-2">Subject</label>
          <select id="subject" name="subject" defaultValue="General Question"
            className="w-full rounded-lg bg-panel border border-gold/15 px-4 py-3 text-bone focus:outline-none focus:border-gold/60">
            <option>General Question</option>
            <option>Editorial Correction</option>
            <option>Feedback / Suggestion</option>
            <option>Report a Broken or Incorrect Link</option>
            <option>Privacy or Personal Data Request</option>
            <option>Copyright / Takedown Notice</option>
            <option>Advertising Inquiry</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm text-gold mb-2">Message</label>
          <textarea id="message" name="message" required rows={7} maxLength={10000}
            placeholder="Please provide enough detail for us to understand and respond to your message."
            className="w-full rounded-lg bg-panel border border-gold/15 px-4 py-3 text-bone placeholder:text-slate-soft focus:outline-none focus:border-gold/60 resize-y" />
        </div>

        <p className="text-xs text-slate-soft leading-relaxed">
          Please do not include passwords, payment card details, government identification numbers or
          other sensitive information unless it is strictly necessary for a lawful request. Submissions
          are processed by Formspree on our behalf. Read our <Link href="/privacy" className="text-gold underline">Privacy Policy</Link>
          {' '}before submitting.
        </p>

        <button type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold text-ink px-8 py-3 font-medium hover:bg-gold-light transition-colors">
          Send Message
        </button>
      </form>

      <div className="glass-card rounded-xl p-6 space-y-3">
        <p className="text-sm text-slate-soft mb-1">Contact details</p>
        <p><span className="text-gold">Website owner:</span> Prince Theophilus</p>
        <p>
          <span className="text-gold">Email:</span>{' '}
          <a href={`mailto:${SITE.contactEmail}`} className="text-bone/80 hover:text-gold">{SITE.contactEmail}</a>
        </p>
        <p>
          <span className="text-gold">Telegram:</span>{' '}
          <a href={SITE.telegramUrl} target="_blank" rel="noopener noreferrer" className="text-bone/80 hover:text-gold">
            MovieNest updates channel
          </a>
        </p>
        <p className="text-xs text-slate-soft leading-relaxed">
          The Telegram channel shares updates and links back to MovieNest. It is not a channel for
          distributing copies of movies or television episodes.
        </p>
      </div>
    </div>
  );
}
