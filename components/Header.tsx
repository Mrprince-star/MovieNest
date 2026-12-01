'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { GENRE_LIST } from '@/lib/tmdb';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = 'movienest-mobile-navigation';

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  const navClass = (href: string) =>
    `transition-colors hover:text-gold focus-visible:text-gold ${isActive(href) ? 'text-gold' : 'text-bone/80'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-gold/10 bg-ink/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2" onClick={() => setOpen(false)} aria-label="MovieNest home">
            <Image src="/logo.png" alt="" width={40} height={40} className="rounded-full" />
            <span className="font-display text-xl tracking-wide sm:text-2xl">
              MOVIE<span className="gold-text">NEST</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-4 font-body text-sm lg:flex xl:gap-6">
            <Link href="/movies" aria-current={isActive('/movies') ? 'page' : undefined} className={navClass('/movies')}>Movies</Link>
            <Link href="/tv" aria-current={isActive('/tv') ? 'page' : undefined} className={navClass('/tv')}>TV Series</Link>
            <div className="group relative">
              <Link href="/genres" aria-haspopup="true" aria-current={isActive('/genres') ? 'page' : undefined} className={navClass('/genres')}>Genres</Link>
              <div className="absolute left-0 top-full z-20 hidden w-96 pt-3 group-hover:block group-focus-within:block">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-lg border border-gold/15 bg-panel p-4 shadow-xl">
                  {GENRE_LIST.map((g) => (
                    <Link key={g.id} href={`/genres/${g.id}`} className="py-1 text-sm text-bone/70 transition-colors hover:text-gold">
                      {g.name}
                    </Link>
                  ))}
                  <Link href="/genres" className="col-span-2 mt-1 border-t border-gold/10 pt-2 text-sm text-gold hover:text-gold-light">
                    View all genres →
                  </Link>
                </div>
              </div>
            </div>
            <Link href="/about" aria-current={isActive('/about') ? 'page' : undefined} className={navClass('/about')}>About</Link>
            <Link href="/blog" aria-current={isActive('/blog') ? 'page' : undefined} className={navClass('/blog')}>Blog</Link>
            <Link href="/watchlist" aria-current={isActive('/watchlist') ? 'page' : undefined} className={navClass('/watchlist')}>Watchlist</Link>
          </nav>

          <form action="/search" role="search" className="hidden items-center sm:flex">
            <input
              type="search"
              name="q"
              placeholder="Search movies & shows"
              aria-label="Search movies and shows"
              className="w-40 rounded-l-full border border-gold/15 bg-panel px-4 py-2 text-sm text-bone placeholder:text-slate-soft focus:border-gold/60 focus:outline-none lg:w-48 xl:w-56"
            />
            <button type="submit" className="rounded-r-full bg-gold px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-gold-light">
              Search
            </button>
          </form>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls={menuId}
            className="inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-gold/20 transition-colors hover:border-gold/60 focus-visible:outline-offset-4 lg:hidden"
          >
            <span className={`block h-0.5 w-5 bg-bone transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-bone transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-bone transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="border-t border-gold/10 bg-ink/95 px-4 py-4 backdrop-blur sm:px-6 lg:hidden">
          <form action="/search" role="search" className="mb-4 flex items-center">
            <input
              type="search"
              name="q"
              placeholder="Search movies & shows"
              aria-label="Search movies and shows"
              className="min-w-0 flex-1 rounded-l-full border border-gold/15 bg-panel px-4 py-2 text-sm text-bone placeholder:text-slate-soft focus:border-gold/60 focus:outline-none"
            />
            <button type="submit" className="rounded-r-full bg-gold px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-gold-light">
              Search
            </button>
          </form>

          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-x-4 gap-y-1 font-body text-sm">
            {[
              { label: 'Movies', href: '/movies' },
              { label: 'TV Series', href: '/tv' },
              { label: 'About', href: '/about' },
              { label: 'Blog', href: '/blog' },
              { label: 'Watchlist', href: '/watchlist' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={isActive(item.href) ? 'page' : undefined} className={`rounded-md py-2 transition-colors hover:text-gold focus-visible:text-gold ${isActive(item.href) ? 'text-gold' : 'text-bone/80'}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-gold/10 pt-4">
            <Link href="/genres" onClick={() => setOpen(false)} className="mb-3 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-ink">
              Browse all genres →
            </Link>
            <div className="flex flex-wrap gap-2">
              {GENRE_LIST.map((g) => (
                <Link key={g.id} href={`/genres/${g.id}`} onClick={() => setOpen(false)} className="rounded-full border border-gold/20 px-3 py-1.5 text-xs text-bone/80 transition-colors hover:border-gold hover:text-gold">
                  {g.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="film-strip" />
    </header>
  );
}
