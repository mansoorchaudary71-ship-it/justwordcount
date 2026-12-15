import { useMemo, useState } from 'react';
import {
  countCharactersWithSpaces,
  countWords,
  splitSentences,
} from '../lib/count';

/**
 * Sentence counter: live sentence, word and character counts, average
 * sentence length, and a per-sentence breakdown so long sentences are
 * easy to spot. Counting rules are the site's standard ones (see
 * src/lib/count.ts): a sentence ends at . ! or ?, and text with no
 * terminator counts as one sentence.
 */
export default function SentenceCounterTool() {
  const [text, setText] = useState('');

  const sentences = useMemo(() => splitSentences(text), [text]);
  const words = useMemo(() => countWords(text), [text]);
  const chars = useMemo(() => countCharactersWithSpaces(text), [text]);
  const avgLength =
    sentences.length > 0 ? words / sentences.length : 0;
  const longest = useMemo(
    () =>
      sentences.reduce(
        (best, s) => {
          const w = countWords(s);
          return w > best.words ? { text: s, words: w } : best;
        },
        { text: '', words: 0 },
      ),
    [sentences],
  );

  return (
    <div>
      <div className="tool-card rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
        <label
          htmlFor="sentence-input"
          className="block text-sm font-semibold text-ink"
        >
          Your text
        </label>
        <textarea
          id="sentence-input"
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
                'The quick brown fox jumps over the lazy dog. This sample text shows how the sentence counter works: paste anything and the counts update instantly. Short sentences are easy to read. Very long sentences, on the other hand, ask the reader to hold a lot of information in their head at once, which is why spotting them matters.',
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
            Sentences
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-white">
            {sentences.length.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Words
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {words.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Characters
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {chars.toLocaleString()}
          </div>
        </div>
        <div className="card-lift min-w-0 rounded-[20px] border border-line bg-white p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">
            Avg. words / sentence
          </div>
          <div className="stat-value mt-1 text-[clamp(1.4rem,7vw,1.875rem)] font-bold tabular-nums text-ink">
            {sentences.length > 0 ? avgLength.toFixed(1) : '—'}
          </div>
        </div>
      </div>

      {sentences.length > 0 && (
        <section
          aria-labelledby="breakdown-heading"
          className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
        >
          <h2
            id="breakdown-heading"
            className="text-lg font-bold tracking-tight text-ink"
          >
            Sentence breakdown
          </h2>
          <p className="mt-1 text-sm text-muted">
            Each sentence with its word count — the longest one is marked,
            so run-on sentences are easy to find.
          </p>
          <ol className="mt-3 space-y-2">
            {sentences.slice(0, 50).map((s, i) => (
              <li
                key={i}
                className="flex flex-wrap items-baseline justify-between gap-2 border-b border-mist pb-2 text-sm last:border-b-0"
              >
                <span className="leading-relaxed text-body">{s}</span>
                <span className="shrink-0 font-semibold tabular-nums text-ink">
                  {countWords(s)} {countWords(s) === 1 ? 'word' : 'words'}
                  {s === longest.text && longest.words > 0
                    ? ' · longest'
                    : ''}
                </span>
              </li>
            ))}
          </ol>
          {sentences.length > 50 && (
            <p className="mt-3 text-sm text-muted">
              Showing the first 50 of {sentences.length.toLocaleString()}{' '}
              sentences.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
