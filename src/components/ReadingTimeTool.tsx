import { useMemo, useState } from 'react';
import {
  READING_WPM,
  SPEAKING_WPM,
  countWords,
  formatDuration,
  readingTimeSeconds,
} from '../lib/count';

/**
 * Reading-time calculator: paste text or enter a word count, pick a
 * reading speed, and get the reading time — plus the speaking time for
 * the same words. Speeds are typical, not exact: slow readers run
 * about 150 words per minute, the average adult reads about 238
 * (the figure this site uses everywhere), and fast readers run about
 * 300. A custom speed can be typed in. Times are estimates — the
 * difficulty of the text is not in the number.
 */
const SPEEDS = [
  { value: 150, label: 'Slow — 150 words/min' },
  { value: READING_WPM, label: `Average — ${READING_WPM} words/min` },
  { value: 300, label: 'Fast — 300 words/min' },
  { value: 0, label: 'Custom speed…' },
];

export default function ReadingTimeTool() {
  const [mode, setMode] = useState<'text' | 'count'>('count');
  const [text, setText] = useState('');
  const [wordsInput, setWordsInput] = useState('1000');
  const [speed, setSpeed] = useState(READING_WPM);
  const [customWpm, setCustomWpm] = useState('200');

  const words =
    mode === 'text' ? countWords(text) : Number(wordsInput);
  const wpm = speed === 0 ? Number(customWpm) : speed;
  const valid =
    Number.isFinite(words) && words > 0 && Number.isFinite(wpm) && wpm > 0;
  const reading = useMemo(
    () => (valid ? readingTimeSeconds(words, wpm) : null),
    [words, wpm, valid],
  );
  const speaking = useMemo(
    () => (valid ? readingTimeSeconds(words, SPEAKING_WPM) : null),
    [words, valid],
  );

  return (
    <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
      <div
        className="flex gap-1 rounded-full bg-mist p-1"
        role="tablist"
        aria-label="How to give the length"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'count'}
          onClick={() => setMode('count')}
          className={
            mode === 'count'
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Enter word count
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'text'}
          onClick={() => setMode('text')}
          className={
            mode === 'text'
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Paste text
        </button>
      </div>

      {mode === 'count' ? (
        <div className="mt-5">
          <label
            htmlFor="rt-words"
            className="block text-sm font-semibold text-ink"
          >
            Words
          </label>
          <input
            id="rt-words"
            type="number"
            min={1}
            value={wordsInput}
            onChange={(e) => setWordsInput(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft sm:w-48"
          />
        </div>
      ) : (
        <div className="mt-5">
          <label
            htmlFor="rt-text"
            className="block text-sm font-semibold text-ink"
          >
            Your text
          </label>
          <textarea
            id="rt-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here…"
            rows={6}
            className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          />
          <p className="mt-1 text-xs text-muted">
            {countWords(text).toLocaleString()} words in the box.
          </p>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="rt-speed"
            className="block text-sm font-semibold text-ink"
          >
            Reading speed
          </label>
          <select
            id="rt-speed"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
          >
            {SPEEDS.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        {speed === 0 && (
          <div>
            <label
              htmlFor="rt-custom"
              className="block text-sm font-semibold text-ink"
            >
              Your speed (words/min)
            </label>
            <input
              id="rt-custom"
              type="number"
              min={1}
              value={customWpm}
              onChange={(e) => setCustomWpm(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
            />
          </div>
        )}
      </div>

      <div
        className="mt-5 min-w-0 rounded-[20px] bg-peri-soft/60 px-5 py-4"
        aria-live="polite"
      >
        <div className="text-xs font-semibold uppercase tracking-wide text-muted">
          Reading time
        </div>
        <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
          {reading === null ? '—' : `about ${formatDuration(reading)}`}
        </div>
        <p className="mt-1 text-sm text-body">
          {valid
            ? `${words.toLocaleString()} words at ${wpm.toLocaleString()} words per minute. Speaking the same words aloud takes about ${formatDuration(speaking ?? 0)} at ${SPEAKING_WPM} words per minute.`
            : 'Enter a word count or paste some text above.'}
        </p>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        An estimate, not a measurement: the speeds are typical figures,
        and hard text takes longer than easy text at the same speed. The
        average of {READING_WPM} words per minute is the figure this site
        uses for reading time everywhere.
      </p>
    </div>
  );
}
