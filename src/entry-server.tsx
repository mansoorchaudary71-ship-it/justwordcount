import { renderToString } from 'react-dom/server';
import App from './App';
import type { RouteId } from './data/pages';

/** Server-side render of one route — used by scripts/prerender.mjs. */
export function render(route: RouteId): string {
  return renderToString(<App route={route} />);
}
