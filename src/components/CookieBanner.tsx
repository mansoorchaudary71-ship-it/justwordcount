import { useEffect, useState } from 'react';
import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';
import { TEXT_STORAGE_KEY, GOAL_STORAGE_KEY } from '../lib/goals';
import { loadGoogleAnalytics } from '../lib/analytics';

const CONSENT_KEY = 'jwc:cookie-consent-v1';

/**
 * Consent banner. Google Analytics loads only after the visitor
 * accepts: a stored "accepted" choice loads it on later visits, and
 * pressing Accept loads it immediately. Declining (or not choosing
 * yet) means analytics is never loaded; declining also clears the
 * saved counter text and goal. The choice itself is kept in
 * localStorage. Renders nothing during prerender/hydration until the
 * stored choice has been checked.
 */
export default function CookieBanner({ current }: { current: RouteId }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY);
      if (stored === 'accepted') loadGoogleAnalytics();
      else if (!stored) setVisible(true);
    } catch {
      /* storage unavailable — stay hidden rather than nag every load */
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      if (choice === 'declined') {
        localStorage.removeItem(TEXT_STORAGE_KEY);
        localStorage.removeItem(GOAL_STORAGE_KEY);
      }
    } catch {
      /* ignore — banner still dismisses for this visit */
    }
    if (choice === 'accepted') loadGoogleAnalytics();
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie and local storage consent"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-3xl border border-[#e7e7e9] bg-white p-5 shadow-[0_12px_40px_rgba(13,12,34,0.16)] sm:inset-x-6 sm:bottom-6 sm:p-6"
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      <p className="text-base font-bold text-[#0d0c22]">
        Analytics and local storage
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#3d3d4e]">
        JustWordCount runs no ads. If you accept, Google Analytics loads
        and sets analytics cookies to measure visits; if you decline, it
        never loads. Your browser&rsquo;s local storage also keeps your
        counter text and word goal on your device so a reload can restore
        them — declining clears that saved text and goal.{' '}
        <a
          href={hrefFor('cookie-policy', current)}
          className="font-semibold text-[#0d0c22] underline decoration-[#f59e0b] decoration-2 underline-offset-2 hover:text-[#2563eb]"
        >
          Cookie Policy
        </a>
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="btn-primary min-h-11 flex-1 rounded-full px-6 py-2.5 text-sm transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:flex-none"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose('declined')}
          className="btn-ghost min-h-11 flex-1 rounded-full px-6 py-2.5 text-sm transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:flex-none"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
