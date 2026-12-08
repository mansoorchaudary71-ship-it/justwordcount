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
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <label
        htmlFor="case-input"
        className="block text-sm font-semibold text-slate-800"
      >
        Your text
      </label>
      <textarea
        id="case-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste your text here…"
        rows={5}
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-base leading-relaxed outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
                ? 'rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white'
                : 'rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-700'
            }
          >
            {m.label}
          </button>
        ))}
      </div>
      <label
        htmlFor="case-output"
        className="mt-5 block text-sm font-semibold text-slate-800"
      >
        Result — {MODES.find((m) => m.mode === mode)?.label}
      </label>
      <textarea
        id="case-output"
        value={output}
        readOnly
        rows={5}
        placeholder="Your converted text appears here…"
        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base leading-relaxed outline-none"
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          disabled={output === ''}
          className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {copied ? 'Copied!' : 'Copy result'}
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          disabled={input === ''}
          className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:border-slate-400 disabled:cursor-not-allowed disabled:text-slate-300"
        >
          Clear
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        * Title Case capitalises every word except small words such as “a”,
        “an”, “the”, “and” and “of” — unless they are the first or last word.
      </p>
    </div>
  );
}
