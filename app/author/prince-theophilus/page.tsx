import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/lib/blog';
import { AUTHOR } from '@/lib/author';
import { SITE } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Prince Theophilus - Author',
  description: AUTHOR.shortBio,
  alternates: { canonical: AUTHOR.profilePath },
  openGraph: {
    title: 'Prince Theophilus - Author at MovieNest',
    description: AUTHOR.shortBio,
    type: 'profile',
    images: [{ url: AUTHOR.imageUrl, width: 400, height: 400, alt: 'Prince Theophilus' }],
  },
};

export default function AuthorPage() {
  const posts = getAllPosts();
  const profileUrl = `${SITE.url}${AUTHOR.profilePath}`;
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'Prince Theophilus - MovieNest Author Profile',
    url: profileUrl,
    mainEntity: {
      '@type': 'Person',
      '@id': profileUrl,
      name: AUTHOR.name,
      url: profileUrl,
      image: AUTHOR.imageUrl,
      description: AUTHOR.shortBio,
      jobTitle: 'Founder and Entertainment Writer',
      worksFor: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      sameAs: [AUTHOR.externalProfileUrl],
      knowsAbout: [...AUTHOR.knowsAbout],
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <div className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-sm text-gold hover:text-gold-light">← Back to Blog</Link>
        <section className="mt-8 rounded-2xl border border-gold/15 bg-panel/50 p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Image
              src={AUTHOR.imageUrl}
              alt="Portrait of Prince Theophilus"
              width={160}
              height={160}
              unoptimized
              priority
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-2 border-gold/40"
            />
            <div>
              <p className="text-xs uppercase tracking-widest text-gold mb-2">Founder &amp; Author</p>
              <h1 className="font-display text-4xl sm:text-5xl tracking-wide">Prince Theophilus</h1>
              <p className="text-slate-soft mt-2">Entertainment writer at MovieNest</p>
              <p className="text-bone/75 leading-relaxed mt-4">{AUTHOR.bio}</p>
              <a
                href={AUTHOR.externalProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-5 text-sm text-gold hover:text-gold-light underline underline-offset-4"
              >
                Read Prince’s professional profile on FaithfulBiz
              </a>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-wide text-gold mb-3">Editorial approach</h2>
          <p className="text-bone/75 leading-relaxed">
            MovieNest aims to make entertainment information useful and clear. Prince works to distinguish confirmed announcements from estimates and speculation, check important claims against reliable sources, and direct readers to legitimate viewing options. Streaming availability can differ by country and change over time, so readers should confirm current availability with the relevant distributor or service.
          </p>
          <h2 className="font-display text-3xl tracking-wide text-gold mt-10 mb-3">Coverage</h2>
          <ul className="list-disc pl-6 space-y-2 text-bone/75">
            {AUTHOR.knowsAbout.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl tracking-wide text-gold mb-5">Articles by Prince</h2>
          <div className="space-y-4">
            {posts.map((post) => (
              <article key={post.slug} className="border-b border-gold/10 pb-4">
                <p className="text-xs text-slate-soft mb-2">
                  {new Date(post.publishedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                </p>
                <h3 className="text-lg text-bone hover:text-gold">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-sm text-bone/65 mt-2">{post.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
