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
        <div className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-3 sm:px-5 sm:pb-5" role="presentation">
          <section
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-consent-title"
            aria-describedby="cookie-consent-description"
            className="mx-auto max-w-3xl rounded-2xl border border-gold/30 bg-[#12161f] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold">Your privacy choices</p>
                <h2 id="cookie-consent-title" className="font-display text-2xl tracking-wide text-bone">
                  Cookie preferences
                </h2>
                <p id="cookie-consent-description" className="mt-2 text-sm leading-relaxed text-bone/75">
                  MovieNest stores your privacy choice and titles you deliberately add to your
                  watchlist on this device. With your permission, Google Analytics helps us understand
                  how the website is used.
                  You can reject optional analytics and still use the site.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-soft">
                  Advertising cookies are not currently enabled on MovieNest. If advertising is introduced,
                  we will update this notice and implement the consent solution required for the relevant regions.
                </p>
              </div>
              <Link href="/cookies" className="shrink-0 text-xs text-gold underline underline-offset-4 hover:text-bone">
                Read Cookie Policy
              </Link>
            </div>

            <div className="mt-5 divide-y divide-gold/10 rounded-xl border border-gold/15">
              <div className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-sm font-medium text-bone">Essential storage</p>
                  <p className="mt-1 text-xs text-slate-soft">Required for core site features and saving your choices.</p>
                </div>
                <span className="rounded-full bg-gold/10 px-3 py-1 text-xs text-gold">Always on</span>
              </div>
              <label className="flex cursor-pointer items-center justify-between gap-4 p-4">
                <span>
                  <span className="block text-sm font-medium text-bone">Analytics</span>
                  <span className="mt-1 block text-xs text-slate-soft">Allows Google Analytics 4 to measure visits and site usage.</span>
                </span>
                <input
                  type="checkbox"
                  checked={analyticsChoice}
                  onChange={(event) => setAnalyticsChoice(event.target.checked)}
                  className="h-5 w-5 accent-[#c9a15c]"
                  aria-label="Allow analytics"
                />
              </label>
              <div className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="text-sm font-medium text-bone">Advertising</p>
                  <p className="mt-1 text-xs text-slate-soft">No advertising cookies or ad personalisation are currently active.</p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-soft">Not active</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
              <button
                type="button"
                onClick={() => savePreferences(false)}
                disabled={saving}
                className="rounded-full border border-bone/20 px-5 py-2.5 text-sm text-bone hover:border-gold/60 hover:text-gold disabled:opacity-50"
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsChoice)}
                disabled={saving}
                className="rounded-full border border-gold/50 px-5 py-2.5 text-sm text-gold hover:bg-gold/10 disabled:opacity-50"
              >
                Save my choices
              </button>
              <button
                type="button"
                onClick={() => savePreferences(true)}
                disabled={saving}
                className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-[#0b0e14] hover:bg-[#e4c989] disabled:opacity-50"
              >
                Allow analytics
              </button>
            </div>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-soft">
              You can change your choice at any time using Cookie settings in the footer. See our{' '}
              <Link href="/privacy" className="text-gold underline">Privacy Policy</Link>.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
