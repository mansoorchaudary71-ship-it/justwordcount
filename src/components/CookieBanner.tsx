import { useEffect, useState } from 'react';
import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';
import { TEXT_STORAGE_KEY, GOAL_STORAGE_KEY } from '../lib/goals';

const CONSENT_KEY = 'jwc:cookie-consent-v1';

/**
 * Dribbble-style consent banner (2026-12-15). Honest wording: the site
 * sets no cookies and runs no analytics or ads — the only storage is
 * browser localStorage (counter text + word goal, on the device).
 * Shown once; the choice itself is kept in localStorage. Declining
 * clears the saved counter text and goal. Renders nothing during
 * prerender/hydration until the stored choice has been checked.
 */
export default function CookieBanner({ current }: { current: RouteId }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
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
        Local storage, not cookies
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#3d3d4e]">
        JustWordCount sets no cookies and runs no analytics or ads. Your
        browser&rsquo;s local storage keeps your counter text and word goal
        on your device so a reload can restore them. Declining clears that
        saved text and goal.{' '}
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
