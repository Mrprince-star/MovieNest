'use client';

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('movienest:open-cookie-settings'))}
      className="text-left hover:text-gold"
    >
      Cookie Settings
    </button>
  );
}
