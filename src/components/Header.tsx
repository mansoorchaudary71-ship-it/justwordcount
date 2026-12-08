import type { RouteId } from '../data/pages';

export function rootFor(route: RouteId): string {
  // Relative link prefix back to the site root, for prerendered pages.
  // Home lives at the root (depth 0); other pages live one level down.
  return route === 'home' ? '' : '../';
}

export function hrefFor(route: RouteId, current: RouteId): string {
  const root = rootFor(current);
  if (route === 'home') return root === '' ? './' : root;
  return `${root}${route}/`;
}

const NAV: { route: RouteId; label: string }[] = [
  { route: 'home', label: 'Word Counter' },
  { route: 'character-counter', label: 'Character Counter' },
  { route: 'case-converter', label: 'Case Converter' },
];

export default function Header({ current }: { current: RouteId }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={hrefFor('home', current)}
          className="flex items-center gap-2 font-bold text-slate-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-base text-white">
            W
          </span>
          <span className="text-lg tracking-tight">WordCounter</span>
        </a>
        <nav aria-label="Tools" className="flex flex-wrap items-center gap-1 text-sm">
          {NAV.map((item) => (
            <a
              key={item.route}
              href={hrefFor(item.route, current)}
              aria-current={item.route === current ? 'page' : undefined}
              className={
                item.route === current
                  ? 'rounded-full bg-indigo-600 px-3 py-1.5 font-semibold text-white'
                  : 'rounded-full px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
