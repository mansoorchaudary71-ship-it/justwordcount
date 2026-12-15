import { useMemo, useState } from 'react';
import { getStats } from '../lib/count';
import { wordFrequency } from '../lib/analysis';

/**
 * Word frequency counter: every distinct word in the text, ranked by
 * how often it appears, with counts and shares. This is not the
 * keyword-density panel on the word counter — that shows only the top
 * 10 content words and what the text is about. This page shows the
 * full ranked list, so it answers "how often does this word appear?"
 * Common words ("the", "and", "of"…) are left out by default; tick
 * the box to count them too.
 */
export default function WordFrequencyTool() {
  const [text, setText] = useState('');
  const [includeStopwords, setIncludeStopwords] = useState(false);
  const [limit, setLimit] = useState(25);

  const stats = useMemo(() => getStats(text), [text]);
  const freq = useMemo(
    () => wordFrequency(text, { includeStopwords, limit }),
    [text, includeStopwords, limit],
  );
  const top = freq.entries[0];

  return (
    <div>
      <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
        <label
          htmlFor="frequency-input"
          className="block text-sm font-semibold text-ink"
        >
          Your text
        </label>
        <textarea
          id="frequency-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here…"
          rows={8}
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
        />
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => setText('')}
            disabled={text === ''}
            className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body disabled:cursor-not-allowed disabled:text-line"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() =>
              setText(
                'The quick brown fox jumps over the lazy dog. The dog was not quick to move, but the fox was quick, and the brown fox jumped again and again while the lazy dog watched the quick brown fox.',
              )
            }
            className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body"
          >
            Try sample text
          </button>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-body">
            <input
              type="checkbox"
              checked={includeStopwords}
              onChange={(e) => setIncludeStopwords(e.target.checked)}
              className="h-4 w-4 accent-[#2f6bff]"
            />
            Include common words (the, and, of…)
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-body">
            Show
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              aria-label="How many words to show"
              className="rounded-full border border-line bg-white px-3 py-3 text-sm outline-none focus:border-royal"
            >
              <option value={10}>Top 10</option>
              <option value={25}>Top 25</option>
              <option value={50}>Top 50</option>
              <option value={100000}>All words</option>
            </select>
          </label>
        </div>
      </div>

      <div
        className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3"
        aria-live="polite"
      >
        <div className="stat-highlight min-w-0 rounded-[20px] p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Total words
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-white">
            {stats.words.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Unique words
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {freq.uniqueWords.toLocaleString()}
          </div>
        </div>
        <div
          className={
            'card-lift min-w-0 rounded-[20px] border border-line bg-white p-4' +
            (top && [...top.word].length > 9
              ? ' col-span-2 sm:col-span-2'
              : '')
          }
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Most common word
          </div>
          <div
            className={
              'stat-value mt-1 font-bold tabular-nums text-ink ' +
              (!top || [...top.word].length <= 6
                ? 'text-3xl'
                : [...top.word].length <= 9
                  ? 'text-2xl sm:text-3xl'
                  : [...top.word].length <= 16
                    ? 'text-[clamp(1.4rem,7vw,1.875rem)]'
                    : 'text-[clamp(1.05rem,5.5vw,1.5rem)]')
            }
          >
            {top ? top.word : '—'}
          </div>
          <div className="mt-1 text-xs text-muted">
            {top ? `${top.count.toLocaleString()} times · ${top.share}%` : 'No words yet'}
          </div>
        </div>
      </div>

      {freq.entries.length > 0 && (
        <section
          aria-labelledby="breakdown-heading"
          className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
        >
          <h2
            id="breakdown-heading"
            className="text-lg font-bold tracking-tight text-ink"
          >
            Word frequency breakdown
          </h2>
          <p className="mt-1 text-sm text-muted">
            Every word ranked by how often it appears — showing{' '}
            {freq.entries.length.toLocaleString()} of{' '}
            {freq.uniqueWords.toLocaleString()} unique words
            {includeStopwords
              ? ', common words included.'
              : ', common words left out.'}
          </p>
          <ol className="mt-3 space-y-2">
            {freq.entries.map((e, i) => (
              <li
                key={e.word}
                className="flex items-center gap-3 border-b border-mist pb-2 text-sm last:border-b-0"
              >
                <span className="w-6 shrink-0 font-semibold tabular-nums text-muted">
                  {i + 1}
                </span>
                <span className="w-28 shrink-0 truncate font-medium text-ink">
                  {e.word}
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${Math.min((e.share / 20) * 100, 100)}%`,
                      background:
                        'linear-gradient(90deg, #2f6bff, #1E51EE)',
                    }}
                  />
                </span>
                <span className="w-24 shrink-0 text-right font-semibold tabular-nums text-body">
                  {e.count}× · {e.share}%
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
