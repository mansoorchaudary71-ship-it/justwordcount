import { useMemo, useState } from 'react';
import { formatDuration, getStats } from '../lib/count';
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
          ? 'rounded-2xl border-2 border-indigo-500 bg-indigo-50 p-4'
          : 'rounded-2xl border border-slate-200 bg-white p-4'
      }
    >
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div
        className={
          highlight
            ? 'mt-1 text-3xl font-bold tabular-nums text-indigo-700'
            : 'mt-1 text-3xl font-bold tabular-nums text-slate-900'
        }
      >
        {value}
      </div>
      {sub ? (
        <div className="mt-1 text-xs text-slate-500">{sub}</div>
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
      ? 'bg-emerald-500'
      : ratio < 1
        ? 'bg-amber-500'
        : 'bg-red-500';
  return (
    <li className="border-b border-slate-100 py-3 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium text-slate-800">
          {name}{' '}
          <span className="text-xs font-normal text-slate-500">{note}</span>
        </span>
        <span
          className={
            over
              ? 'text-sm font-semibold tabular-nums text-red-600'
              : 'text-sm font-semibold tabular-nums text-slate-700'
          }
        >
          {over
            ? `${-remaining} over`
            : `${remaining} left`}{' '}
          <span className="font-normal text-slate-400">
            ({chars.toLocaleString()} / {limit.toLocaleString()})
          </span>
        </span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={chars}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-label={`${name} character usage`}
      >
        <div className={`h-full rounded-full ${bar}`} style={{ width: `${ratio * 100}%` }} />
      </div>
    </li>
  );
}

export default function WordCounterTool({
  emphasizeCharacters,
}: {
  emphasizeCharacters?: boolean;
}) {
  const [text, setText] = useState('');
  const [tab, setTab] = useState<'counter' | 'case'>('counter');
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => getStats(text), [text]);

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
        className="flex gap-1 rounded-full bg-slate-100 p-1"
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
              ? 'flex-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm'
              : 'flex-1 rounded-full px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-800'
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
              ? 'flex-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm'
              : 'flex-1 rounded-full px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-800'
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
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <label
              htmlFor="counter-input"
              className="block text-sm font-semibold text-slate-800"
            >
              Your text
            </label>
            <textarea
              id="counter-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here…"
              rows={8}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base leading-relaxed outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                disabled={text === ''}
                className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {copied ? 'Copied!' : 'Copy text'}
              </button>
              <button
                type="button"
                onClick={() => setText('')}
                disabled={text === ''}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setText(SAMPLE_TEXT)}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400"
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
          </div>

          <section
            aria-labelledby="limits-heading"
            className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
          >
            <h2
              id="limits-heading"
              className="text-lg font-bold tracking-tight text-slate-900"
            >
              Character limits
            </h2>
            <p className="mt-1 text-sm text-slate-500">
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
