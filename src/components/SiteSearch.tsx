import { useDeferredValue, useMemo, useState } from 'react';
import { PAGES, type RouteId } from '../data/pages';
import { hrefFor } from './Header';

/**
 * Dribbble-style site search (2026-12-15): soft pill, segment select
 * inside, circular accent button. Filters the real tool/guide pages
 * client-side; selecting a result navigates to that existing route.
 * No tool/counting logic is touched.
 */
const TOOLS: RouteId[] = [
  'home',
  'character-counter',
  'case-converter',
  'tool-words-to-pages',
  'tool-sentence-counter',
  'tool-paragraph-counter',
  'tool-reading-time',
  'tool-word-frequency',
];
const GUIDES: RouteId[] = [
  'guide-essay-word-count',
  'guide-character-limits',
  'guide-words-per-page',
  'guide-novel-word-count',
  'guide-write-1000-words',
  'guide-resume-word-count',
];

type Segment = 'all' | 'tools' | 'guides';

export default function SiteSearch({
  current,
  autoFocus = false,
  onEscape,
}: {
  current: RouteId;
  autoFocus?: boolean;
  onEscape?: () => void;
}) {
  const [query, setQuery] = useState('');
  const [segment, setSegment] = useState<Segment>('all');
  const [open, setOpen] = useState(false);

  const pool = segment === 'tools' ? TOOLS : segment === 'guides' ? GUIDES : [...TOOLS, ...GUIDES];
  // Deferred query: typing stays responsive while the (small, local)
  // filter runs at lower priority — no artificial delay, no network.
  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return [];
    return pool
      .filter((r) => {
        const p = PAGES[r];
        return `${p.title} ${p.h1} ${p.path}`.toLowerCase().includes(q);
      })
      .slice(0, 6);
  }, [deferredQuery, segment]); // eslint-disable-line react-hooks/exhaustive-deps

  const goFirst = () => {
    if (results[0]) window.location.href = hrefFor(results[0], current);
  };

  return (
    <div className="relative">
      <form
        role="search"
        className="search-bar flex items-center gap-1 rounded-full py-1 pl-5 pr-1"
        onSubmit={(e) => {
          e.preventDefault();
          goFirst();
        }}
      >
        <label className="sr-only" htmlFor="site-search">
          Search tools and guides
        </label>
        <input
          id="site-search"
          type="search"
          value={query}
          placeholder="Search tools & guides…"
          autoComplete="off"
          autoFocus={autoFocus}
          aria-expanded={open && Boolean(query.trim())}
          aria-controls="site-search-results"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              setOpen(false);
              onEscape?.();
            }
            if (e.key === 'ArrowDown' && results.length > 0) {
              e.preventDefault();
              document
                .querySelector<HTMLAnchorElement>('#site-search-results a')
                ?.focus();
            }
          }}
          className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        />
        <label className="sr-only" htmlFor="site-search-segment">
          Search category
        </label>
        <select
          id="site-search-segment"
          className="search-bar-seg hidden min-[420px]:block"
          value={segment}
          onChange={(e) => setSegment(e.target.value as Segment)}
        >
          <option value="all">All</option>
          <option value="tools">Tools</option>
          <option value="guides">Guides</option>
        </select>
        <button type="submit" className="search-bar-btn" aria-label="Search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </form>
      {open && deferredQuery.trim() && (
        <div
          id="site-search-results"
          className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-ronin-navy/10"
        >
          {results.length === 0 ? (
            <p className="px-5 py-4 text-sm text-muted">
              No tool or guide matches “{deferredQuery.trim()}”.
            </p>
          ) : (
            <ul>
              {results.map((r) => (
                <li key={r}>
                  <a
                    href={hrefFor(r, current)}
                    className="block px-5 py-3 text-sm font-medium text-ink hover:bg-mist"
                  >
                    {PAGES[r].h1}
                    <span className="mt-0.5 block text-xs font-normal text-muted">
                      {TOOLS.includes(r) ? 'Tool' : 'Guide'} · /{PAGES[r].path}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
