import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App, { routeFromPath } from './App';

const route = routeFromPath(window.location.pathname);
const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Missing #root element');

const app = (
  <StrictMode>
    <App route={route} />
  </StrictMode>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
