import SafeImage from '@/components/SafeImage';
import { IMG } from '@/lib/tmdb';
import { SITE } from '@/lib/config';

type Props = {
  backdropPath?: string | null;
  title?: string;
  overview?: string;
};

export default function Hero({ backdropPath, title, overview }: Props) {
  return (
    <section className="relative overflow-hidden nest-texture">
      <div className="absolute inset-0">
        <SafeImage
          src={IMG.backdrop(backdropPath, 'w1280')}
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/20" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-32 lg:px-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold">
          {SITE.brandTagline}
        </p>
        <h1 className="max-w-2xl font-display text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
          {title ?? (
            <>
              Movies worth <span className="gold-text">talking about.</span>
            </>
          )}
        </h1>
        {overview && (
          <p className="mt-6 max-w-2xl whitespace-normal break-words text-bone/70 sm:max-w-xl">
            {overview}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={SITE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-ink transition-colors hover:bg-gold-light"
          >
            Join our Telegram
          </a>
          <a
            href="#trending"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 font-medium text-bone transition-colors hover:border-gold"
          >
            Browse trending
          </a>
        </div>
      </div>
    </section>
  );
}
