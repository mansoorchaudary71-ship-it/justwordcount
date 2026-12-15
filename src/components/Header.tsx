import { useState } from 'react';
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
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3">
        <a
          href={hrefFor('home', current)}
          className="flex shrink-0 items-center gap-2"
          aria-label="JustWordCount — home"
        >
          <Logo className="h-9 w-9 shrink-0 rounded-xl shadow-lg shadow-ronin-navy/40 ring-1 ring-white/40" />
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Just<span className="text-gradient">WordCount</span>
          </span>
        </a>

        <div className="hidden md:block">
          <NavLinks current={current} />
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            {menuOpen ? '✕' : '☰'}
          </span>
        </button>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-3">
        <SiteSearch current={current} />
      </div>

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
