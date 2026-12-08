import { useMemo, useState } from 'react';
import { convertCase, type CaseMode } from '../lib/count';

const MODES: { mode: CaseMode; label: string; hint: string }[] = [
  { mode: 'upper', label: 'UPPERCASE', hint: 'ALL CAPS' },
  { mode: 'lower', label: 'lowercase', hint: 'all small' },
  { mode: 'title', label: 'Title Case', hint: 'Every Word Capitalised*' },
  { mode: 'sentence', label: 'Sentence case', hint: 'First word capitalised' },
  { mode: 'capitalized', label: 'Capitalized Words', hint: 'Every Word' },
];

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function CaseConverterTool() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<CaseMode>('title');
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => convertCase(input, mode), [input, mode]);

  const handleCopy = async () => {
    if (output === '') return;
    if (await copyText(output)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-[20px] border border-line bg-white p-4 shadow-sm sm:p-6">
      <label
        htmlFor="case-input"
        className="block text-sm font-semibold text-ink"
      >
        Your text
      </label>
      <textarea
        id="case-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste your text here…"
        rows={5}
        className="mt-2 w-full rounded-2xl border border-line px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft"
      />
      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Case options"
      >
        {MODES.map((m) => (
          <button
            key={m.mode}
            type="button"
            onClick={() => setMode(m.mode)}
            aria-pressed={mode === m.mode}
            className={
              mode === m.mode
                ? 'rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white'
                : 'rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-body hover:border-royal hover:text-royal-dark'
            }
          >
            {m.label}
          </button>
        ))}
      </div>
      <label
        htmlFor="case-output"
        className="mt-5 block text-sm font-semibold text-ink"
      >
        Result — {MODES.find((m) => m.mode === mode)?.label}
      </label>
      <textarea
        id="case-output"
        value={output}
        readOnly
        rows={5}
        placeholder="Your converted text appears here…"
        className="mt-2 w-full rounded-2xl border border-line bg-mist px-4 py-3 text-base leading-relaxed outline-none"
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          disabled={output === ''}
          className="rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal-dark disabled:cursor-not-allowed disabled:bg-line"
        >
          {copied ? 'Copied!' : 'Copy result'}
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          disabled={input === ''}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-body hover:border-muted disabled:cursor-not-allowed disabled:text-line"
        >
          Clear
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        * Title Case capitalises every word except small words such as “a”,
        “an”, “the”, “and” and “of” — unless they are the first or last word.
      </p>
    </div>
  );
}
