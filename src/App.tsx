import type { RouteId } from './data/pages';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import CharacterCounterPage from './pages/CharacterCounterPage';
import CaseConverterPage from './pages/CaseConverterPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import ContactPage from './pages/ContactPage';
import TermsPage from './pages/TermsPage';
import DisclaimerPage from './pages/DisclaimerPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import GuideEssayPage from './pages/GuideEssayPage';
import GuideLimitsPage from './pages/GuideLimitsPage';
import GuideWordsPerPage from './pages/GuideWordsPerPage';
import GuideNovelPage from './pages/GuideNovelPage';
import GuideWrite1000Page from './pages/GuideWrite1000Page';
import GuideResumePage from './pages/GuideResumePage';
import ToolWordsToPagesPage from './pages/ToolWordsToPagesPage';
import ToolSentenceCounterPage from './pages/ToolSentenceCounterPage';
import ToolParagraphCounterPage from './pages/ToolParagraphCounterPage';
import ToolReadingTimePage from './pages/ToolReadingTimePage';
import ToolWordFrequencyPage from './pages/ToolWordFrequencyPage';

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
  if (p.endsWith('/disclaimer')) return 'disclaimer';
  if (p.endsWith('/cookie-policy')) return 'cookie-policy';
  if (p.endsWith('/essay-word-count')) return 'guide-essay-word-count';
  if (p.endsWith('/character-limits')) return 'guide-character-limits';
  if (p.endsWith('/how-many-words-per-page')) return 'guide-words-per-page';
  if (p.endsWith('/how-many-words-in-a-novel')) return 'guide-novel-word-count';
  if (p.endsWith('/how-long-to-write-1000-words'))
    return 'guide-write-1000-words';
  if (p.endsWith('/resume-word-count')) return 'guide-resume-word-count';
  if (p.endsWith('/words-to-pages')) return 'tool-words-to-pages';
  if (p.endsWith('/sentence-counter')) return 'tool-sentence-counter';
  if (p.endsWith('/paragraph-counter')) return 'tool-paragraph-counter';
  if (p.endsWith('/reading-time-calculator')) return 'tool-reading-time';
  if (p.endsWith('/word-frequency-counter')) return 'tool-word-frequency';
  return 'home';
}

export default function App({ route }: { route: RouteId }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-royal focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white">Skip to main content</a>
      <Header current={route} />
      <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <Breadcrumbs current={route} />
        {route === 'home' && <HomePage />}
        {route === 'character-counter' && <CharacterCounterPage />}
        {route === 'case-converter' && <CaseConverterPage />}
        {route === 'about' && <AboutPage />}
        {route === 'privacy' && <PrivacyPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'terms' && <TermsPage />}
        {route === 'disclaimer' && <DisclaimerPage />}
        {route === 'cookie-policy' && <CookiePolicyPage />}
        {route === 'guide-essay-word-count' && <GuideEssayPage />}
        {route === 'guide-character-limits' && <GuideLimitsPage />}
        {route === 'guide-words-per-page' && <GuideWordsPerPage />}
        {route === 'guide-novel-word-count' && <GuideNovelPage />}
        {route === 'guide-write-1000-words' && <GuideWrite1000Page />}
        {route === 'guide-resume-word-count' && <GuideResumePage />}
        {route === 'tool-words-to-pages' && <ToolWordsToPagesPage />}
        {route === 'tool-sentence-counter' && <ToolSentenceCounterPage />}
        {route === 'tool-paragraph-counter' && <ToolParagraphCounterPage />}
        {route === 'tool-reading-time' && <ToolReadingTimePage />}
        {route === 'tool-word-frequency' && <ToolWordFrequencyPage />}
      </main>
      <Footer current={route} />
      <CookieBanner current={route} />
    </div>
  );
}
