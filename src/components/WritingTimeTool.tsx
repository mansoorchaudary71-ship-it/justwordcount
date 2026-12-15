import { useMemo, useState } from 'react';
import { formatDuration } from '../lib/count';

/**
 * Writing-time calculator for the how-long-to-write-1000-words guide:
 * a word count plus a drafting pace (finished words per minute) gives
 * the time. The paces are labelled as what they are — finished words
 * per minute while drafting, not keystrokes — and the result is an
 * estimate: thinking and research are not in the number.
 */
const PACES = [
  { value: 60, label: 'Typing only — 60 words/min' },
  { value: 40, label: 'Fast draft — 40 words/min' },
  { value: 25, label: 'Steady draft — 25 words/min' },
  { value: 15, label: 'Careful draft — 15 words/min' },
  { value: 10, label: 'Research-heavy — 10 words/min' },
];

export default function WritingTimeTool() {
  const [words, setWords] = useState('1000');
  const [pace, setPace] = useState(25);

  const minutes = useMemo(() => {
    const w = Number(words);
    if (!Number.isFinite(w) || w <= 0) return null;
    return w / pace;
  }, [words, pace]);

  return (
    <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wt-words"
            className="block text-sm font-semibold text-ink"
          >
            Words to write
          </label>
          <input
            id="wt-words"
            type="number"
            min={1}
            value={words}
            onChange={(e) => setWords(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          />
        </div>
        <div>
          <label
            htmlFor="wt-pace"
            className="block text-sm font-semibold text-ink"
          >
            Drafting pace
          </label>
          <select
            id="wt-pace"
            value={pace}
            onChange={(e) => setPace(Number(e.target.value))}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          >
            {PACES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="mt-5 min-w-0 rounded-[20px] bg-peri-soft/60 px-5 py-4"
        aria-live="polite"
      >
        <div className="text-xs font-semibold uppercase tracking-wide text-muted">
          Estimated time
        </div>
        <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
          {minutes === null
            ? '—'
            : `about ${formatDuration(Math.round(minutes * 60))}`}
        </div>
        <p className="mt-1 text-sm text-body">
          {Number(words) > 0 && Number.isFinite(Number(words))
            ? `${Number(words).toLocaleString()} words at ${pace} finished words per minute.`
            : 'Enter a word count above.'}
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        An estimate, not a measurement: the pace is finished words per
        minute while drafting. Thinking time, research and revising are not
        in the number — they are what make real writing slower than typing.
      </p>
    </div>
  );
}
