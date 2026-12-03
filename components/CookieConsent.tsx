'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SITE } from '@/lib/config';

type ConsentPreferences = {
  version: 1;
  necessary: true;
  analytics: boolean;
  advertising: false;
  updatedAt: string;
};

const CONSENT_KEY = 'movienest_cookie_consent_v1';
const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function applyConsent(preferences: ConsentPreferences) {
  const gaDisabledKey = `ga-disable-${SITE.gaMeasurementId}`;
  (window as unknown as Record<string, unknown>)[gaDisabledKey] = !preferences.analytics;

  window.gtag?.('consent', 'update', {
    analytics_storage: preferences.analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });
}

export default function CookieConsent() {
  const pathname = usePathname();
  const [preferences, setPreferences] = useState<ConsentPreferences | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);
  const [saving, setSaving] = useState(false);
  const analyticsLoaded = useRef(false);
  const previousPath = useRef(pathname);

  const openSettings = useCallback(() => {
    setAnalyticsChoice(preferences?.analytics ?? false);
    setOpen(true);
  }, [preferences]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ConsentPreferences>;
        if (
          parsed.version === 1 &&
          parsed.necessary === true &&
          typeof parsed.analytics === 'boolean' &&
          parsed.advertising === false &&
          typeof parsed.updatedAt === 'string' &&
          Date.now() - Date.parse(parsed.updatedAt) < CONSENT_MAX_AGE_MS &&
          Date.now() >= Date.parse(parsed.updatedAt)
        ) {
          const valid: ConsentPreferences = {
            version: 1,
            necessary: true,
            analytics: parsed.analytics,
            advertising: false,
            updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
          };
          setPreferences(valid);
          setAnalyticsChoice(valid.analytics);
        } else {
          setOpen(true);
        }
      } else {
        setOpen(true);
      }
    } catch {
      setOpen(true);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    const handleOpen = () => openSettings();
    window.addEventListener('movienest:open-cookie-settings', handleOpen);
    return () => window.removeEventListener('movienest:open-cookie-settings', handleOpen);
  }, [openSettings]);

  useEffect(() => {
    if (!ready || !preferences) return;
    applyConsent(preferences);

    if (!preferences.analytics) {
      analyticsLoaded.current = false;
      return;
    }

    const gaDisabledKey = `ga-disable-${SITE.gaMeasurementId}`;
    (window as unknown as Record<string, unknown>)[gaDisabledKey] = false;
    const scriptId = 'movienest-google-analytics';
    const existing = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (existing) {
      if (existing.dataset.loaded === 'true') {
        if (existing.dataset.configured !== 'true') {
          window.gtag?.('js', new Date());
          window.gtag?.('config', SITE.gaMeasurementId, { send_page_view: false });
          existing.dataset.configured = 'true';
        }
        analyticsLoaded.current = true;
        window.gtag?.('event', 'page_view', {
          page_path: window.location.pathname + window.location.search,
        });
      }
      return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaMeasurementId}`;
    script.onload = () => {
      script.dataset.loaded = 'true';
      if ((window as unknown as Record<string, unknown>)[gaDisabledKey] === true) return;
      window.gtag?.('js', new Date());
      window.gtag?.('config', SITE.gaMeasurementId, { send_page_view: false });
      script.dataset.configured = 'true';
      analyticsLoaded.current = true;
      window.gtag?.('event', 'page_view', {
        page_path: window.location.pathname + window.location.search,
      });
    };
    document.head.appendChild(script);
  }, [ready, preferences]);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      if (preferences?.analytics && analyticsLoaded.current) {
        window.gtag?.('event', 'page_view', { page_path: pathname });
      }
    }
  }, [pathname, preferences]);

  const savePreferences = useCallback((analytics: boolean) => {
    setSaving(true);
    const next: ConsentPreferences = {
      version: 1,
      necessary: true,
      analytics,
      advertising: false,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch {
      // If storage is unavailable, this choice applies for the current page only.
    }
    setPreferences(next);
    setAnalyticsChoice(analytics);
    setOpen(false);
    setSaving(false);
  }, []);

  if (!ready) return null;

  return (
    <>
      {open && (
        <div className="fixed inset-x-0 bottom-0 z-[70] px-2 pb-2 sm:px-5 sm:pb-5" role="presentation">
          <section
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-consent-title"
            aria-describedby="cookie-consent-description"
            className="mx-auto max-h-[calc(100dvh-1rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-gold/30 bg-[#12161f] p-4 shadow-2xl sm:p-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="max-w-xl">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold sm:text-xs">Your privacy choices</p>
                <h2 id="cookie-consent-title" className="font-display text-xl tracking-wide text-bone sm:text-2xl">
                  Cookie preferences
                </h2>
                <p id="cookie-consent-description" className="mt-1.5 text-xs leading-relaxed text-bone/75 sm:mt-2 sm:text-sm">
                  MovieNest saves your privacy choice and watchlist on this device. If you allow it,
                  Google Analytics measures site usage. You can reject analytics and still use the site.
                </p>
              </div>
              <Link href="/cookies" className="w-fit shrink-0 text-xs text-gold underline underline-offset-4 hover:text-bone">
                Read Cookie Policy
              </Link>
            </div>

            <div className="mt-3 divide-y divide-gold/10 rounded-xl border border-gold/15 sm:mt-5">
              <div className="flex items-center justify-between gap-3 p-3 sm:gap-4 sm:p-4">
                <div>
                  <p className="text-sm font-medium text-bone">Essential storage</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-soft sm:mt-1 sm:text-xs">Required for core site features and saving your choices.</p>
                </div>
                <span className="shrink-0 rounded-full bg-gold/10 px-3 py-1 text-[11px] text-gold sm:text-xs">Always on</span>
              </div>
              <label className="flex cursor-pointer items-center justify-between gap-3 p-3 sm:gap-4 sm:p-4">
                <span>
                  <span className="block text-sm font-medium text-bone">Analytics</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-slate-soft sm:mt-1 sm:text-xs">Allows Google Analytics 4 to measure visits and site usage.</span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsChoice}
                  onChange={(event) => setAnalyticsChoice(event.target.checked)}
                  className="h-5 w-5 shrink-0 accent-[#c9a15c]"
                  aria-label="Allow analytics"
                />
              </label>
              <div className="flex items-center justify-between gap-3 p-3 sm:gap-4 sm:p-4">
                <div>
                  <p className="text-sm font-medium text-bone">Advertising</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-soft sm:mt-1 sm:text-xs">Advertising cookies and ad personalisation are not currently active.</p>
                </div>
                <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-soft sm:text-xs">Not active</span>
              </div>
            </div>

            <div className="mt-3 flex flex-col-reverse gap-2 sm:mt-5 sm:flex-row sm:flex-wrap sm:justify-end">
              <button
                type="button"
                onClick={() => savePreferences(false)}
                disabled={saving}
                className="rounded-full border border-bone/20 px-5 py-2 text-sm text-bone hover:border-gold/60 hover:text-gold disabled:opacity-50 sm:py-2.5"
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsChoice)}
                disabled={saving}
                className="rounded-full border border-gold/50 px-5 py-2 text-sm text-gold hover:bg-gold/10 disabled:opacity-50 sm:py-2.5"
              >
                Save my choices
              </button>
              <button
                type="button"
                onClick={() => savePreferences(true)}
                disabled={saving}
                className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-[#0b0e14] hover:bg-[#e4c989] disabled:opacity-50 sm:py-2.5"
              >
                Allow analytics
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-soft sm:mt-4 sm:text-[11px]">
              You can change your choice at any time using Cookie settings in the footer. See our{' '}
              <Link href="/privacy" className="text-gold underline">Privacy Policy</Link>.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
