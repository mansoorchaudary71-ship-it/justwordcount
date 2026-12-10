import { PAGES, type RouteId } from '../data/pages';
import { hrefFor } from './Header';

/**
 * Visible breadcrumb trail ("Home / <page>") on every page except the
 * homepage. The BreadcrumbList JSON-LD in the prerenderer mirrors this
 * exact trail, so schema and visible page can never drift apart.
 */
export default function Breadcrumbs({ current }: { current: RouteId }) {
  if (current === 'home') return null;
  const meta = PAGES[current];
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a
            href={hrefFor('home', current)}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            Home
          </a>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="font-medium text-ink">
          {meta.h1}
        </li>
      </ol>
    </nav>
  );
}
