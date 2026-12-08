import type { RouteId } from './data/pages';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CharacterCounterPage from './pages/CharacterCounterPage';
import CaseConverterPage from './pages/CaseConverterPage';

/** Route from a URL pathname — matches by suffix so the site works under
 *  a custom domain or a project sub-path alike. */
export function routeFromPath(pathname: string): RouteId {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p.endsWith('/case-converter')) return 'case-converter';
  if (p.endsWith('/character-counter')) return 'character-counter';
  return 'home';
}

export default function App({ route }: { route: RouteId }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header current={route} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        {route === 'home' && <HomePage />}
        {route === 'character-counter' && <CharacterCounterPage />}
        {route === 'case-converter' && <CaseConverterPage />}
      </main>
      <Footer current={route} />
    </div>
  );
}
