import type { RouteId } from './data/pages';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CharacterCounterPage from './pages/CharacterCounterPage';
import CaseConverterPage from './pages/CaseConverterPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import GuideEssayPage from './pages/GuideEssayPage';
import GuideLimitsPage from './pages/GuideLimitsPage';
import GuideWordsPerPage from './pages/GuideWordsPerPage';
import GuideNovelPage from './pages/GuideNovelPage';
import GuideWrite1000Page from './pages/GuideWrite1000Page';
import ToolWordsToPagesPage from './pages/ToolWordsToPagesPage';
import ToolSentenceCounterPage from './pages/ToolSentenceCounterPage';

/** Route from a URL pathname — matches by suffix so the site works under
 *  a custom domain or a project sub-path alike. */
export function routeFromPath(pathname: string): RouteId {
  const p = pathname.replace(/\/+$/, '') || '/';
  if (p.endsWith('/case-converter')) return 'case-converter';
  if (p.endsWith('/character-counter')) return 'character-counter';
  if (p.endsWith('/about')) return 'about';
  if (p.endsWith('/privacy-policy')) return 'privacy';
  if (p.endsWith('/contact')) return 'contact';
  if (p.endsWith('/terms')) return 'terms';
  if (p.endsWith('/essay-word-count')) return 'guide-essay-word-count';
  if (p.endsWith('/character-limits')) return 'guide-character-limits';
  if (p.endsWith('/how-many-words-per-page')) return 'guide-words-per-page';
  if (p.endsWith('/how-many-words-in-a-novel')) return 'guide-novel-word-count';
  if (p.endsWith('/how-long-to-write-1000-words'))
    return 'guide-write-1000-words';
  if (p.endsWith('/words-to-pages')) return 'tool-words-to-pages';
  if (p.endsWith('/sentence-counter')) return 'tool-sentence-counter';
  return 'home';
}

export default function App({ route }: { route: RouteId }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header current={route} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <Breadcrumbs current={route} />
        {route === 'home' && <HomePage />}
        {route === 'character-counter' && <CharacterCounterPage />}
        {route === 'case-converter' && <CaseConverterPage />}
        {route === 'about' && <AboutPage />}
        {route === 'privacy' && <PrivacyPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'terms' && <TermsPage />}
        {route === 'guide-essay-word-count' && <GuideEssayPage />}
        {route === 'guide-character-limits' && <GuideLimitsPage />}
        {route === 'guide-words-per-page' && <GuideWordsPerPage />}
        {route === 'guide-novel-word-count' && <GuideNovelPage />}
        {route === 'guide-write-1000-words' && <GuideWrite1000Page />}
        {route === 'tool-words-to-pages' && <ToolWordsToPagesPage />}
        {route === 'tool-sentence-counter' && <ToolSentenceCounterPage />}
      </main>
      <Footer current={route} />
    </div>
  );
}
