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
  const [expanded, setExpanded] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);
  const [saving, setSaving] = useState(false);
  const analyticsLoaded = useRef(false);
  const previousPath = useRef(pathname);

  const openSettings = useCallback(() => {
    setAnalyticsChoice(preferences?.analytics ?? false);
    setExpanded(true);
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
    setExpanded(false);
    setSaving(false);
  }, []);

  if (!ready || !open) return null;

  const choiceClass = 'min-h-11 rounded-lg border border-gold/50 px-3 py-2 text-sm font-semibold text-bone hover:bg-gold/10 disabled:opacity-50';

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-5 sm:pb-5">
      <section role="dialog" aria-modal="false" aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-description"
        className="mx-auto max-h-[55dvh] max-w-xl overflow-y-auto overscroll-contain rounded-xl border border-gold/30 bg-[#12161f] p-3 shadow-2xl sm:p-4">
        <h2 id="cookie-consent-title" className="font-semibold text-sm text-bone sm:text-base">Cookie preferences</h2>
        <p id="cookie-consent-description" className="mt-1 text-xs leading-relaxed text-bone/80 sm:text-sm">
          We use essential storage and optional Google Analytics to measure site usage. Analytics is your choice.
        </p>
        {expanded && (
          <div className="mt-3 space-y-2 rounded-lg border border-gold/15 p-3 text-xs text-bone/80">
            <div className="flex justify-between gap-3"><span>Essential storage</span><span>Always on</span></div>
            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3">
              <span>Allow analytics</span>
              <input type="checkbox" checked={analyticsChoice} onChange={(event) => setAnalyticsChoice(event.target.checked)} className="h-5 w-5 accent-[#c9a15c]" />
            </label>
            <div className="flex justify-between gap-3"><span>Advertising</span><span>Not active</span></div>
          </div>
        )}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => savePreferences(false)} disabled={saving} className={choiceClass}>Reject optional</button>
          <button type="button" onClick={() => savePreferences(true)} disabled={saving} className={choiceClass}>Allow analytics</button>
          {expanded && <button type="button" onClick={() => savePreferences(analyticsChoice)} disabled={saving} className={choiceClass + ' col-span-2'}>Save choices</button>}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-xs text-gold">
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)} className="min-h-8 underline underline-offset-4">{expanded ? 'Hide settings' : 'Settings'}</button>
          <Link href="/cookies" className="inline-flex min-h-8 items-center underline underline-offset-4">Cookie policy</Link>
        </div>
      </section>
    </div>
  );
}
