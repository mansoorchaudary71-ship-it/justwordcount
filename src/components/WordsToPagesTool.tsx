import { useMemo, useState } from 'react';
import {
  WORDS_PER_PAGE_DOUBLE,
  WORDS_PER_PAGE_SINGLE,
  formatPages,
  pagesToWords,
  wordsToPages,
} from '../lib/convert';

/**
 * Words <-> pages converter. Used by the words-to-pages tool page and
 * embedded in the how-many-words-per-page guide — one component, two
 * URLs. The standard figures are 250 words per double-spaced page and
 * 500 per single-spaced page (12pt Times New Roman, 1-inch margins);
 * the reader can change the words-per-page figure when their formatting
 * differs, instead of the tool pretending one number fits every page.
 */
export default function WordsToPagesTool() {
  const [mode, setMode] = useState<'words' | 'pages'>('words');
  const [amount, setAmount] = useState('1000');
  const [spacing, setSpacing] = useState<'double' | 'single'>('double');
  const [wordsPerPage, setWordsPerPage] = useState(
    String(WORDS_PER_PAGE_DOUBLE),
  );

  const standardWpp =
    spacing === 'double' ? WORDS_PER_PAGE_DOUBLE : WORDS_PER_PAGE_SINGLE;
  const wpp = Number(wordsPerPage);
  const parsed = Number(amount);
  const valid = Number.isFinite(parsed) && parsed > 0;
  const wppValid = Number.isFinite(wpp) && wpp > 0;

  const result = useMemo(() => {
    if (!valid || !wppValid) return null;
    return mode === 'words'
      ? formatPages(wordsToPages(parsed, wpp))
      : `${Math.round(pagesToWords(parsed, wpp)).toLocaleString()} words`;
  }, [mode, parsed, wpp, valid, wppValid]);

  return (
    <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
      <div
        className="flex gap-1 rounded-full bg-mist p-1"
        role="tablist"
        aria-label="Conversion direction"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'words'}
          onClick={() => {
            setMode('words');
            setAmount('1000');
          }}
          className={
            mode === 'words'
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Words → Pages
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'pages'}
          onClick={() => {
            setMode('pages');
            setAmount('4');
          }}
          className={
            mode === 'pages'
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Pages → Words
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wtp-amount"
            className="block text-sm font-semibold text-ink"
          >
            {mode === 'words' ? 'Words' : 'Pages'}
          </label>
          <input
            id="wtp-amount"
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          />
        </div>
        <div>
          <label
            htmlFor="wtp-spacing"
            className="block text-sm font-semibold text-ink"
          >
            Line spacing
          </label>
          <select
            id="wtp-spacing"
            value={spacing}
            onChange={(e) => {
              const next = e.target.value as 'double' | 'single';
              setSpacing(next);
              setWordsPerPage(
                String(
                  next === 'double'
                    ? WORDS_PER_PAGE_DOUBLE
                    : WORDS_PER_PAGE_SINGLE,
                ),
              );
            }}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          >
            <option value="double">Double-spaced</option>
            <option value="single">Single-spaced</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="wtp-wpp"
          className="block text-sm font-semibold text-ink"
        >
          Words per page
        </label>
        <input
          id="wtp-wpp"
          type="number"
          min={1}
          value={wordsPerPage}
          onChange={(e) => setWordsPerPage(e.target.value)}
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft sm:w-48"
        />
        <p className="mt-1 text-xs text-muted">
          Standard figure for {spacing === 'double' ? 'double' : 'single'}
          -spaced pages: {standardWpp} words. Change it if your font,
          font size or margins are different.
        </p>
      </div>

      <div
        className="mt-5 min-w-0 rounded-[20px] bg-peri-soft/60 px-5 py-4"
        aria-live="polite"
      >
        <div className="text-xs font-semibold uppercase tracking-wide text-muted">
          {mode === 'words' ? 'Pages' : 'Words'}
        </div>
        <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
          {result ?? '—'}
        </div>
        <p className="mt-1 text-sm text-body">
          {mode === 'words'
            ? `${Number.isFinite(parsed) && parsed > 0 ? parsed.toLocaleString() : '—'} words at ${Number.isFinite(wpp) && wpp > 0 ? wpp.toLocaleString() : '—'} words per page, ${spacing}-spaced.`
            : `${Number.isFinite(parsed) && parsed > 0 ? parsed.toLocaleString() : '—'} ${spacing}-spaced ${parsed === 1 ? 'page' : 'pages'} at ${Number.isFinite(wpp) && wpp > 0 ? wpp.toLocaleString() : '—'} words per page.`}
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Assumes 12pt Times New Roman with 1-inch margins. A different font,
        font size or margin changes how many words fit — the words-per-page
        figure above is the place to adjust for that.
      </p>
    </div>
  );
}
