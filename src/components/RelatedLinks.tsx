import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';
import Reveal from './Reveal';

/** Cross-links shown at the bottom of every page: the other tools and
 *  guides, minus the page the reader is already on. */
const GROUPS: { heading: string; links: { route: RouteId; label: string }[] }[] = [
  {
    heading: 'More free tools',
    links: [
      { route: 'home', label: 'Word Counter' },
      { route: 'character-counter', label: 'Character Counter' },
      { route: 'case-converter', label: 'Case Converter' },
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
          Keep going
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
