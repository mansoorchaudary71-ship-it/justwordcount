import { useEffect, useMemo, useRef, useState } from 'react';
import { countWords, formatDuration, getStats } from '../lib/count';
import {
  fleschLabel,
  keywordDensity,
} from '../lib/analysis';
import {
  gradeLabel,
  readabilityScores,
} from '../lib/readability';
import {
  clearSavedText,
  goalProgress,
  loadSavedGoal,
  loadSavedText,
  parseGoalInput,
  saveGoal,
  saveText,
} from '../lib/goals';
import {
  MAX_UPLOAD_BYTES,
  extractTextFromFile,
  supportedExtensionsLabel,
} from '../lib/upload';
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

/** localStorage when it exists (never during prerender), else null. */
function storage(): Storage | null {
  return typeof localStorage === 'undefined' ? null : localStorage;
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
  // Long values (e.g. a 13-letter top keyword) get a wider card and a
  // smaller font so the word always stays inside the card.
  const len = [...value].length;
  const wide = len > 9;
  const size =
    len <= 6
      ? 'text-3xl'
      : len <= 9
        ? 'text-2xl sm:text-3xl'
        : len <= 16
          ? 'text-[clamp(1.4rem,7vw,1.875rem)]'
          : 'text-[clamp(1.05rem,5.5vw,1.5rem)]';
  return (
    <div
      className={
        (highlight
          ? 'stat-highlight rounded-[20px] p-4'
          : 'card-lift rounded-[20px] border border-line bg-white p-4') +
        ' min-w-0' +
        (wide ? ' col-span-2 sm:col-span-2 lg:col-span-2' : '')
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
            ? `stat-value mt-1 ${size} font-bold tabular-nums text-white`
            : `stat-value mt-1 ${size} font-bold tabular-nums text-ink`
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

function ReadabilityRow({
  name,
  what,
  score,
  label,
}: {
  name: string;
  what: string;
  score: string;
  label: string;
}) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-mist py-3 last:border-b-0">
      <div className="min-w-0">
        <span className="font-medium text-ink">{name}</span>
        <span className="mt-0.5 block text-sm text-muted">{what}</span>
      </div>
      <div className="shrink-0 text-right">
        <span className="block text-lg font-bold tabular-nums text-ink">
          {score}
        </span>
        <span className="block text-xs text-muted">{label}</span>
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
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>(
    'idle',
  );
  const [goal, setGoal] = useState<number | null>(null);
  const [goalInput, setGoalInput] = useState('');
  const [uploadMsg, setUploadMsg] = useState<{
    kind: 'ok' | 'error';
    text: string;
  } | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const skipFirstSave = useRef(true);
  const skipFirstGoalSave = useRef(true);

  const stats = useMemo(() => getStats(text), [text]);
  const readability = useMemo(() => readabilityScores(text), [text]);
  const keywords = useMemo(() => keywordDensity(text), [text]);
  const topKeyword = keywords[0];
  const progress = goal === null ? null : goalProgress(stats.words, goal);
  const parsedGoal = parseGoalInput(goalInput);

  // Restore the auto-saved draft and goal after hydration. (Done in an
  // effect, not in the initial state, so the first client render matches
  // the prerendered HTML and hydration does not warn.)
  useEffect(() => {
    const saved = loadSavedText(storage());
    if (saved !== '') setText(saved);
    const savedGoal = loadSavedGoal(storage());
    if (savedGoal !== null) {
      setGoal(savedGoal);
      setGoalInput(String(savedGoal));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-save the text (debounced 500 ms). Skips the first run so mounting
  // with an empty box does not write anything.
  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      saveText(storage(), text);
      setSaveState(text === '' ? 'idle' : 'saved');
    }, 500);
    return () => window.clearTimeout(timer);
  }, [text]);

  // Persist the goal. Skips the first run (mount / restore).
  useEffect(() => {
    if (skipFirstGoalSave.current) {
      skipFirstGoalSave.current = false;
      return;
    }
    saveGoal(storage(), goal);
  }, [goal]);

  const handleCopy = async () => {
    if (text === '') return;
    if (await copyText(text)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setText('');
    clearSavedText(storage());
    setSaveState('idle');
    setUploadMsg(null);
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset so the same file can be picked again.
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const loaded = await extractTextFromFile(file);
      setText(loaded);
      setUploadMsg({
        kind: 'ok',
        text: `Loaded ${file.name} — ${countWords(loaded).toLocaleString()} words. This replaced the text above.`,
      });
    } catch (err) {
      setUploadMsg({
        kind: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Could not read that file.',
      });
    } finally {
      setUploading(false);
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
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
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
              ? 'gradient-pill flex-1 rounded-full px-4 py-3 text-sm font-semibold'
              : 'flex-1 rounded-full px-4 py-3 text-sm font-medium text-muted hover:text-ink'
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
                className="btn-primary rounded-full px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-line"
              >
                {copied ? 'Copied!' : 'Copy text'}
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={text === ''}
                className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body disabled:cursor-not-allowed disabled:text-line"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setText(SAMPLE_TEXT)}
                className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body"
              >
                Try sample text
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                aria-busy={uploading}
                className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body disabled:cursor-not-allowed disabled:text-line"
              >
                {uploading ? 'Reading file…' : 'Upload file'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.docx"
                className="hidden"
                aria-label="Upload a text file"
                onChange={handleFile}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Upload reads {supportedExtensionsLabel()} files up to{' '}
              {Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB entirely in your
              browser — nothing is sent to a server. Uploading a file replaces
              the text above. PDFs are not supported yet.
            </p>
            {uploadMsg && (
              <p
                role="status"
                className={
                  uploadMsg.kind === 'ok'
                    ? 'mt-2 text-sm font-medium text-emerald-700'
                    : 'mt-2 text-sm font-medium text-red-600'
                }
              >
                {uploadMsg.text}
              </p>
            )}
            {text !== '' && saveState !== 'idle' && (
              <p className="mt-2 text-xs text-muted" role="status">
                {saveState === 'saving'
                  ? 'Saving…'
                  : 'Auto-saved in this browser — reloading the page keeps your text. Clear deletes the saved copy.'}
              </p>
            )}
          </div>

          <section
            aria-label="Word goal"
            className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label
                  htmlFor="word-goal-input"
                  className="block text-sm font-semibold text-ink"
                >
                  Word goal
                </label>
                <input
                  id="word-goal-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  placeholder="e.g. 500"
                  className="mt-2 w-32 rounded-2xl border border-line px-4 py-3 text-base tabular-nums outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (parsedGoal !== null) setGoal(parsedGoal);
                }}
                disabled={parsedGoal === null}
                className="btn-primary rounded-full px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-line"
              >
                Set goal
              </button>
              {goal !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setGoal(null);
                    setGoalInput('');
                  }}
                  className="btn-ghost rounded-full border border-line bg-white px-5 py-3 text-sm font-medium text-body"
                >
                  Clear goal
                </button>
              )}
            </div>
            {progress === null ? (
              <p className="mt-3 text-sm text-muted">
                Set a word goal — for an essay, a blog post or a writing
                session — and watch your progress here. The goal is saved in
                this browser with your text.
              </p>
            ) : (
              <>
                <div
                  className="mt-4 h-2 overflow-hidden rounded-full bg-mist"
                  role="progressbar"
                  aria-valuenow={progress.words}
                  aria-valuemin={0}
                  aria-valuemax={progress.goal}
                  aria-label="Word goal progress"
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-out"
                    style={{
                      width: `${progress.percent}%`,
                      background: progress.reached
                        ? 'linear-gradient(90deg, #34d399, #059669)'
                        : 'linear-gradient(90deg, #2f6bff, #1E51EE)',
                    }}
                  />
                </div>
                <p className="mt-2 text-sm text-body" role="status">
                  {progress.reached ? (
                    <span className="font-semibold text-emerald-700">
                      Goal reached — {progress.words.toLocaleString()} of{' '}
                      {progress.goal.toLocaleString()} words!
                    </span>
                  ) : (
                    <>
                      <span className="font-semibold tabular-nums">
                        {progress.words.toLocaleString()} of{' '}
                        {progress.goal.toLocaleString()} words
                      </span>{' '}
                      · {progress.percent}% ·{' '}
                      {progress.remaining.toLocaleString()} words to go
                    </>
                  )}
                </p>
              </>
            )}
          </section>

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
              value={
                readability.flesch === null
                  ? '—'
                  : readability.flesch.toFixed(1)
              }
              sub={
                readability.flesch === null
                  ? 'needs 10+ words'
                  : `${fleschLabel(readability.flesch)} (Flesch)`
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

          <section
            aria-labelledby="readability-heading"
            className="card-lift mt-4 rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6"
          >
            <h2
              id="readability-heading"
              className="text-lg font-bold tracking-tight text-ink"
            >
              Readability scores
            </h2>
            {readability.fleschKincaid === null ? (
              <p className="mt-1 text-sm text-muted">
                Type at least 10 words to see readability scores — five
                published formulas that estimate how hard your text is to
                read.
              </p>
            ) : (
              <>
                <p className="mt-1 text-sm text-muted">
                  Five published formulas, each estimating the US school grade
                  a reader needs — except Flesch Reading Ease, which scores
                  0–100 (higher is easier).
                </p>
                <ul className="mt-2">
                  <ReadabilityRow
                    name="Flesch Reading Ease"
                    what="How easy the text is to read, 0–100. Higher is easier."
                    score={(readability.flesch as number).toFixed(1)}
                    label={fleschLabel(readability.flesch as number)}
                  />
                  <ReadabilityRow
                    name="Flesch–Kincaid Grade Level"
                    what="The US school grade a reader needs to understand the text."
                    score={`Grade ${(readability.fleschKincaid as number).toFixed(1)}`}
                    label={gradeLabel(readability.fleschKincaid)}
                  />
                  <ReadabilityRow
                    name="Gunning Fog Index"
                    what="Years of schooling needed to read it on first reading. 8–12 is plain English."
                    score={`Grade ${(readability.fog as number).toFixed(1)}`}
                    label={gradeLabel(readability.fog as number)}
                  />
                  <ReadabilityRow
                    name="SMOG Index"
                    what="The grade needed to fully understand the text, not just get the gist."
                    score={`Grade ${(readability.smog as number).toFixed(1)}`}
                    label={
                      gradeLabel(readability.smog as number) +
                      (readability.smogEstimated
                        ? ' · estimated — fewer than 30 sentences'
                        : '')
                    }
                  />
                  <ReadabilityRow
                    name="Coleman–Liau Index"
                    what="A grade level from letters and sentence length — no syllable guessing."
                    score={`Grade ${(readability.colemanLiau as number).toFixed(1)}`}
                    label={gradeLabel(readability.colemanLiau as number)}
                  />
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Scores are estimated. Syllables are counted with a rule of
                  thumb, so unusual words can shift a score by a grade or two,
                  and compound words such as “bookkeeper” count as hard words.
                  SMOG is most reliable on texts of 30 sentences or more.
                </p>
              </>
            )}
          </section>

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
