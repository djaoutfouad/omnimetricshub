import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

/**
 * ConsentBanner Component
 *
 * Provides transparent notice regarding client-side calculation execution and essential local storage.
 * Mounts only after the first real user interaction (scroll, pointerdown, or keydown) so it never
 * competes with initial FCP/LCP paint or triggers layout shift.
 */
const CONSENT_KEY = 'omni_privacy_consent';

function hasStoredConsent(): boolean {
  try {
    if (localStorage.getItem(CONSENT_KEY)) return true;
  } catch {}
  try {
    if (sessionStorage.getItem(CONSENT_KEY)) return true;
  } catch {}
  try {
    if (typeof document !== 'undefined' && document.cookie.includes(`${CONSENT_KEY}=`)) {
      return true;
    }
  } catch {}
  return false;
}

function saveConsentChoice(value: 'accepted' | 'essential_only') {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {}
  try {
    sessionStorage.setItem(CONSENT_KEY, value);
  } catch {}
  try {
    if (typeof document !== 'undefined') {
      document.cookie = `${CONSENT_KEY}=${value}; path=/; max-age=31536000; SameSite=Lax`;
    }
  } catch {}
}

export const ConsentBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (hasStoredConsent()) return;

    const showBanner = () => {
      if (!hasStoredConsent()) {
        setIsVisible(true);
      }
      cleanup();
    };

    const timer = window.setTimeout(showBanner, 1200);

    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', showBanner);
      window.removeEventListener('pointerdown', showBanner);
      window.removeEventListener('keydown', showBanner);
    };

    window.addEventListener('scroll', showBanner, { passive: true, once: true });
    window.addEventListener('pointerdown', showBanner, { passive: true, once: true });
    window.addEventListener('keydown', showBanner, { passive: true, once: true });

    return cleanup;
  }, []);

  const handleAccept = () => {
    saveConsentChoice('accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    saveConsentChoice('essential_only');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy and Transparency Notice"
      role="complementary"
      className="fixed bottom-3 left-3 sm:left-4 w-[calc(100vw-1.5rem)] max-w-[260px] sm:max-w-[280px] z-40 bg-slate-900/95 text-slate-100 p-3 rounded-2xl shadow-xl border border-slate-800 backdrop-blur-md text-xs space-y-2 transition-all animate-in fade-in slide-in-from-bottom-4"
    >
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 font-bold text-white text-xs">
          <Cookie className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>Privacy & Transparency Notice</span>
        </div>
        <button
          type="button"
          onClick={handleDecline}
          className="text-slate-300 hover:text-white p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg transition cursor-pointer"
          aria-label="Close Notice"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-slate-300 text-[10.5px] leading-snug">
        Calculations run in your browser. Local storage remembers your currency and this notice choice; Google AdSense may use advertising cookies as described in the Privacy Policy.
      </p>

      <div className="flex items-center justify-between pt-0.5 gap-1.5">
        <Link
          to="/privacy/"
          className="text-slate-300 hover:text-emerald-300 text-[10.5px] underline underline-offset-2 transition font-medium"
        >
          Privacy Policy
        </Link>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDecline}
            className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10.5px] font-bold transition cursor-pointer border border-slate-700"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[10.5px] font-bold transition shadow-sm cursor-pointer"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
};
