import { useMemo, useState } from 'react';
import {
  countCharactersWithSpaces,
  countWords,
  getStats,
} from '../lib/count';

/**
 * Paragraph counter: live paragraph, word and character counts, average
 * words per paragraph, and a per-paragraph breakdown so long paragraphs
 * are easy to spot. Counting rules are the site's standard ones (see
 * src/lib/count.ts): a paragraph is a non-empty line — blank lines
 * separate paragraphs, and a line with only spaces does not count.
 */
export default function ParagraphCounterTool() {
  const [text, setText] = useState('');

  const stats = useMemo(() => getStats(text), [text]);
  const paragraphs = useMemo(
    () => text.split('\n').filter((line) => line.trim() !== ''),
    [text],
  );
  const avgLength =
    paragraphs.length > 0 ? stats.words / paragraphs.length : 0;
  const longest = useMemo(
    () =>
      paragraphs.reduce(
        (best, p) => {
          const w = countWords(p);
          return w > best.words ? { text: p, words: w } : best;
        },
        { text: '', words: 0 },
      ),
    [paragraphs],
  );

  return (
    <div>
      <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
        <label
          htmlFor="paragraph-input"
          className="block text-sm font-semibold text-ink"
        >
          Your text
        </label>
        <textarea
          id="paragraph-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here…"
          rows={8}
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
        />
        <div className="mt-4 flex flex-wrap items-center gap-3">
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
                'The quick brown fox jumps over the lazy dog. This sample text shows how the paragraph counter works: paste anything and the counts update instantly.\n\nA paragraph is one idea. Short paragraphs are easier to read on a screen, which is why online writing runs shorter than print — and the breakdown below shows how long each of yours actually is.\n\nTry it: paste an essay, a blog post or a cover letter and see the shape of it at a glance.',
              )
            }
            className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body"
          >
            Try sample text
          </button>
        </div>
      </div>

      <div
        className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
        aria-live="polite"
      >
        <div className="stat-highlight min-w-0 rounded-[20px] p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Paragraphs
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-white">
            {paragraphs.length.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Words
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {stats.words.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Characters
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {countCharactersWithSpaces(text).toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Avg. words / paragraph
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {paragraphs.length > 0 ? avgLength.toFixed(1) : '—'}
          </div>
        </div>
      </div>

      {paragraphs.length > 0 && (
        <section
          aria-labelledby="breakdown-heading"
          className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
        >
          <h2
            id="breakdown-heading"
            className="text-lg font-bold tracking-tight text-ink"
          >
            Paragraph breakdown
          </h2>
          <p className="mt-1 text-sm text-muted">
            Each paragraph with its word count — the longest one is marked,
            so the blocks that need splitting are easy to find.
          </p>
          <ol className="mt-3 space-y-2">
            {paragraphs.slice(0, 50).map((p, i) => (
              <li
                key={i}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-mist pb-2 text-sm last:border-b-0"
              >
                <span className="leading-relaxed text-body">{p}</span>
                <span className="shrink-0 font-semibold tabular-nums text-ink">
                  {countWords(p)} {countWords(p) === 1 ? 'word' : 'words'}
                  {p === longest.text && longest.words > 0
                    ? ' · longest'
                    : ''}
                </span>
              </li>
            ))}
          </ol>
          {paragraphs.length > 50 && (
            <p className="mt-3 text-sm text-muted">
              Showing the first 50 of {paragraphs.length.toLocaleString()}{' '}
              paragraphs.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
