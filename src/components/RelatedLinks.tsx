import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';
import Reveal from './Reveal';

/** One heading per page, so the section heading is never the same
 *  on two pages. */
const ROUTE_HEADINGS: Record<RouteId, string> = {
  home: 'More free tools and guides',
  'character-counter': 'More counting tools and guides',
  'case-converter': 'More text tools and guides',
  about: 'Try the tools JustWordCount offers',
  privacy: 'The free tools, still private',
  contact: 'More tools to explore',
  terms: 'The tools these terms cover',
  disclaimer: 'The tools this disclaimer covers',
  'cookie-policy': 'The free tools, still cookie-free',
  'guide-essay-word-count': 'More essay and counting help',
  'guide-character-limits': 'More character and word help',
  'guide-words-per-page': 'More pages, words and guides',
  'guide-novel-word-count': 'More writing-length guides',
  'guide-write-1000-words': 'More writing-time help',
  'guide-resume-word-count': 'More resume and cover-letter help',
  'tool-words-to-pages': 'More converters and counters',
  'tool-sentence-counter': 'More sentence and word tools',
  'tool-paragraph-counter': 'More paragraph and word tools',
  'tool-reading-time': 'More reading-time help',
  'tool-word-frequency': 'More word tools and guides',
};

/** Cross-links shown at the bottom of every page: the other tools and
 *  guides, minus the page the reader is already on. */
const GROUPS: { heading: string; links: { route: RouteId; label: string }[] }[] = [
  {
    heading: 'More free tools',
    links: [
      { route: 'home', label: 'Word Counter' },
      { route: 'character-counter', label: 'Character Counter' },
      { route: 'case-converter', label: 'Case Converter' },
      { route: 'tool-words-to-pages', label: 'Words to Pages Converter' },
      { route: 'tool-sentence-counter', label: 'Sentence Counter' },
      { route: 'tool-paragraph-counter', label: 'Paragraph Counter' },
      { route: 'tool-reading-time', label: 'Reading Time Calculator' },
      { route: 'tool-word-frequency', label: 'Word Frequency Counter' },
    ],
  },
  {
    heading: 'Guides',
    links: [
      {
        route: 'guide-essay-word-count',
        label: 'How to count words for an essay',
      },
      {
        route: 'guide-character-limits',
        label: 'Character limits for X, LinkedIn, Instagram & more',
      },
      {
        route: 'guide-words-per-page',
        label: 'How many words per page?',
      },
      {
        route: 'guide-novel-word-count',
        label: 'How many words in a novel?',
      },
      {
        route: 'guide-write-1000-words',
        label: 'How long to write 1,000 words?',
      },
      {
        route: 'guide-resume-word-count',
        label: 'How many words in a resume & cover letter?',
      },
    ],
  },
];

export default function RelatedLinks({ current }: { current: RouteId }) {
  const groups = GROUPS.map((g) => ({
    ...g,
    links: g.links.filter((l) => l.route !== current),
  })).filter((g) => g.links.length > 0);
  if (groups.length === 0) return null;
  return (
    <Reveal className="mt-12">
      <section aria-labelledby="more-heading">
        <h2 id="more-heading" className="text-2xl font-bold tracking-tight">
          {ROUTE_HEADINGS[current]}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {groups.map((g) => (
            <div
              key={g.heading}
              className="card-lift rounded-[20px] border border-line bg-white p-5 shadow-sm"
            >
              <h3 className="font-display text-base font-bold">{g.heading}</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {g.links.map((l) => (
                  <li key={l.route}>
                    <a
                      href={hrefFor(l.route, current)}
                      className="font-medium text-royal hover:text-navy hover:underline"
                    >
                      {l.label} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
