import { useRef, useState } from 'react';
import { PAGES, type RouteId } from '../data/pages';
import Logo from './Logo';
import SiteSearch from './SiteSearch';

export function rootFor(route: RouteId): string {
  // Relative link prefix back to the site root, for prerendered pages.
  // Home lives at the root (depth 0); other pages live one level down.
  return route === 'home' ? '' : '../';
}

export function hrefFor(route: RouteId, current: RouteId): string {
  const root = rootFor(current);
  const path = PAGES[route].path;
  if (route === 'home') return root === '' ? './' : root;
  return `${root}${path}`;
}

const NAV: { route: RouteId; label: string }[] = [
  { route: 'home', label: 'Word Counter' },
  { route: 'character-counter', label: 'Character Counter' },
  { route: 'case-converter', label: 'Case Converter' },
  { route: 'guide-resume-word-count', label: 'Resume Guide' },
  { route: 'guide-essay-word-count', label: 'Guides' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
];

function NavLinks({
  current,
  onNavigate,
  vertical,
}: {
  current: RouteId;
  onNavigate?: () => void;
  vertical?: boolean;
}) {
  return (
    <nav
      aria-label="Main"
      className={
        vertical
          ? 'flex flex-col gap-1 text-sm'
          : 'flex flex-wrap items-center gap-1 text-sm'
      }
    >
      {NAV.map((item) => {
        const isActive =
          item.route === current ||
          (item.route === 'guide-essay-word-count' &&
            current === 'guide-character-limits');
        // Touch target: 44px on the mobile (vertical) menu; the desktop
        // pills stay compact (mouse targets, 32px > WCAG 2.2 AA 24px min).
        const pad = vertical ? 'px-4 py-3' : 'px-3 py-1.5';
        return (
          <a
            key={item.route}
            href={hrefFor(item.route, current)}
            onClick={onNavigate}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? `gradient-pill rounded-full ${pad} font-semibold`
                : `rounded-full ${pad} font-medium text-body hover:bg-sand hover:text-navy`
            }
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}

export default function Header({ current }: { current: RouteId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const closeSearch = () => {
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  };
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3">
        <a
          href={hrefFor('home', current)}
          className="flex shrink-0 items-center gap-2"
          aria-label="JustWordCount — home"
        >
          <Logo className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            just word count<span className="text-[#f59e0b]">.</span>
          </span>
        </a>

        <div className="hidden md:block">
          <NavLinks current={current} />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={searchButtonRef}
            type="button"
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563eb]/25 ${
              searchOpen
                ? 'border-[#f59e0b] bg-[#f59e0b] text-[#231300]'
                : 'border-line bg-white text-ink hover:bg-sand'
            }`}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            title="Search tools & guides"
            onClick={() => {
              setSearchOpen(!searchOpen);
              if (!searchOpen) setMenuOpen(false);
            }}
          >
            {searchOpen ? (
              <span aria-hidden="true" className="text-xl leading-none">
                ✕
              </span>
            ) : (
              <svg
                width="21"
                height="21"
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
            )}
          </button>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => {
              setMenuOpen(!menuOpen);
              if (!menuOpen) setSearchOpen(false);
            }}
          >
            <span aria-hidden="true" className="text-xl leading-none">
              {menuOpen ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div
          id="header-search-panel"
          className="border-t border-line bg-white/95"
          onKeyDown={(e) => {
            if (e.key === 'Escape') closeSearch();
          }}
        >
          <div className="mx-auto max-w-5xl px-4 py-3">
            <SiteSearch current={current} autoFocus onEscape={closeSearch} />
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-line bg-white px-4 py-3 md:hidden">
          <NavLinks
            current={current}
            vertical
            onNavigate={() => setMenuOpen(false)}
          />
        </div>
      )}
    </header>
  );
}
