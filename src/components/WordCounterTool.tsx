import { useMemo, useState } from 'react';
import { formatDuration, getStats } from '../lib/count';
import {
  fleschLabel,
  fleschReadingEase,
  keywordDensity,
} from '../lib/analysis';
import { PLATFORM_LIMITS, SAMPLE_TEXT } from '../data/pages';
import CaseConverterTool from './CaseConverterTool';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function StatCard({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        highlight
          ? 'stat-highlight rounded-[20px] p-4'
          : 'card-lift rounded-[20px] border border-line bg-white p-4'
      }
    >
      <div
        className={
          highlight
            ? 'text-xs font-semibold uppercase tracking-wide text-white/70'
            : 'text-xs font-semibold uppercase tracking-wide text-muted'
        }
      >
        {label}
      </div>
      <div
        className={
          highlight
            ? 'mt-1 text-3xl font-bold tabular-nums text-white'
            : 'mt-1 text-3xl font-bold tabular-nums text-ink'
        }
      >
        <span key={value} className="stat-pop">
          {value}
        </span>
      </div>
      {sub ? (
        <div
          className={
            highlight ? 'mt-1 text-xs text-white/70' : 'mt-1 text-xs text-muted'
          }
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
}

function PlatformLimitRow({
  name,
  limit,
  note,
  chars,
}: {
  name: string;
  limit: number;
  note: string;
  chars: number;
}) {
  const remaining = limit - chars;
  const over = remaining < 0;
  const ratio = Math.min(chars / limit, 1);
  const bar =
    ratio < 0.8
      ? 'linear-gradient(90deg, #34d399, #059669)'
      : ratio < 1
        ? 'linear-gradient(90deg, #fbbf24, #f59e0b)'
        : 'linear-gradient(90deg, #f87171, #dc2626)';
  return (
    <li className="border-b border-mist py-3 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium text-ink">
          {name}{' '}
          <span className="text-xs font-normal text-muted">{note}</span>
        </span>
        <span
          className={
            over
              ? 'text-sm font-semibold tabular-nums text-red-600'
              : 'text-sm font-semibold tabular-nums text-body'
          }
        >
          {over
            ? `${-remaining} over`
            : `${remaining} left`}{' '}
          <span className="font-normal text-muted">
            ({chars.toLocaleString()} / {limit.toLocaleString()})
          </span>
        </span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-mist"
        role="progressbar"
        aria-valuenow={chars}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-label={`${name} character usage`}
      >
        <div
          className="h-full rounded-full transition-[width] duration-300 ease-out"
          style={{ width: `${ratio * 100}%`, background: bar }}
        />
      </div>
    </li>
  );
}

export default function WordCounterTool({
  emphasizeCharacters,
  limitsHeading = 'Character limits',
  densityHeading = 'Keyword density',
}: {
  emphasizeCharacters?: boolean;
  /** Page-specific section headings so the headings are never the same
   *  on two pages — this tool is embedded on five pages. */
  limitsHeading?: string;
  densityHeading?: string;
}) {
  const [text, setText] = useState('');
  const [tab, setTab] = useState<'counter' | 'case'>('counter');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => getStats(text), [text]);
  const flesch = useMemo(() => fleschReadingEase(text), [text]);
  const keywords = useMemo(() => keywordDensity(text), [text]);
  const topKeyword = keywords[0];

  const handleCopy = async () => {
    if (text === '') return;
    if (await copyText(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      <div
        className="flex gap-1 rounded-full bg-mist p-1"
        role="tablist"
        aria-label="Tools"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'counter'}
          onClick={() => setTab('counter')}
          className={
            tab === 'counter'
              ? 'gradient-pill flex-1 rounded-full px-4 py-2 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Word Counter
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'case'}
          onClick={() => setTab('case')}
          className={
            tab === 'case'
              ? 'gradient-pill flex-1 rounded-full px-4 py-2 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-2 text-sm font-medium text-muted hover:text-ink'
          }
        >
          Case Converter
        </button>
      </div>

      {tab === 'case' ? (
        <div className="mt-4">
          <CaseConverterTool />
        </div>
      ) : (
        <>
          <div className="tool-card mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
            <label
              htmlFor="counter-input"
              className="block text-sm font-semibold text-ink"
            >
              Your text
            </label>
            <textarea
              id="counter-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here…"
              rows={8}
              className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={text === ''}
                className="btn-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-line"
              >
                {copied ? 'Copied!' : 'Copy text'}
              </button>
              <button
                type="button"
                onClick={() => setText('')}
                disabled={text === ''}
                className="btn-ghost rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-body disabled:cursor-not-allowed disabled:text-line"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setText(SAMPLE_TEXT)}
                className="btn-ghost rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-body"
              >
                Try sample text
              </button>
            </div>
          </div>

          <div
            className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
            aria-live="polite"
          >
            <StatCard
              label="Words"
              value={stats.words.toLocaleString()}
              highlight={!emphasizeCharacters}
            />
            <StatCard
              label="Characters"
              value={stats.charactersWithSpaces.toLocaleString()}
              sub="with spaces"
              highlight={emphasizeCharacters}
            />
            <StatCard
              label="Characters"
              value={stats.charactersWithoutSpaces.toLocaleString()}
              sub="without spaces"
            />
            <StatCard
              label="Sentences"
              value={stats.sentences.toLocaleString()}
            />
            <StatCard
              label="Paragraphs"
              value={stats.paragraphs.toLocaleString()}
            />
            <StatCard
              label="Reading time"
              value={formatDuration(stats.readingSeconds)}
              sub="at 238 words/min"
            />
            <StatCard
              label="Speaking time"
              value={formatDuration(stats.speakingSeconds)}
              sub="at 150 words/min"
            />
            <StatCard
              label="Reading ease"
              value={flesch === null ? '—' : String(flesch)}
              sub={
                flesch === null
                  ? 'needs 10+ words'
                  : `${fleschLabel(flesch)} (Flesch)`
              }
            />
            <StatCard
              label="Top keyword"
              value={topKeyword ? topKeyword.word : '—'}
              sub={
                topKeyword
                  ? `${topKeyword.count}× · ${topKeyword.density}% of words`
                  : 'type some text'
              }
            />
          </div>

          {keywords.length > 0 && (
            <section
              aria-labelledby="density-heading"
              className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
            >
              <h2
                id="density-heading"
                className="text-lg font-bold tracking-tight text-ink"
              >
                {densityHeading}
              </h2>
              <p className="mt-1 text-sm text-muted">
                The words your text is actually about — common words like
                “the” and “and” are left out. Density is each word&apos;s
                share of all words.
              </p>
              <ul className="mt-3 space-y-2">
                {keywords.map((k) => (
                  <li key={k.word} className="flex items-center gap-3 text-sm">
                    <span className="w-28 shrink-0 truncate font-medium text-ink">
                      {k.word}
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-mist">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${Math.min((k.density / 20) * 100, 100)}%`,
                          background:
                            'linear-gradient(90deg, #2f6bff, #1E51EE)',
                        }}
                      />
                    </span>
                    <span className="w-24 shrink-0 text-right font-semibold tabular-nums text-body">
                      {k.count}× · {k.density}%
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section
            aria-labelledby="limits-heading"
            className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
          >
            <h2
              id="limits-heading"
              className="text-lg font-bold tracking-tight text-ink"
            >
              {limitsHeading}
            </h2>
            <p className="mt-1 text-sm text-muted">
              How your text fits the character limits of popular platforms —
              checked live as you type.
            </p>
            <ul className="mt-2">
              {PLATFORM_LIMITS.map((p) => (
                <PlatformLimitRow
                  key={p.name}
                  name={p.name}
                  limit={p.limit}
                  note={p.note}
                  chars={stats.charactersWithSpaces}
                />
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
