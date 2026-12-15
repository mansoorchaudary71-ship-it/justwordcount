import type { RouteId } from '../data/pages';
import { hrefFor } from './Header';
import Logo from './Logo';
import { ContactIconButtons } from './ContactIcons';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, CONTACT_WHATSAPP } from '../data/pages';

function FooterCol({
  heading,
  links,
  current,
}: {
  heading: string;
  links: { route: RouteId; label: string }[];
  current: RouteId;
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
        {heading}
      </h3>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.route}>
            <a
              href={hrefFor(l.route, current)}
              className="text-peri hover:text-white"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ current }: { current: RouteId }) {
  return (
    <footer id="site-tools" className="footer-gradient text-white">
      <div className="footer-hairline" />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <a
          href={hrefFor('home', current)}
          className="mb-4 flex items-center gap-2"
          aria-label="JustWordCount — home"
        >
          <Logo variant="dark" className="h-9 w-9 shrink-0" />
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            just word count<span className="text-[#f59e0b]">.</span>
          </span>
        </a>
        <div className="mb-8">
          <ContactIconButtons email={CONTACT_EMAIL} whatsapp={CONTACT_WHATSAPP} phoneTel={CONTACT_PHONE_TEL} phoneDisplay={CONTACT_PHONE_DISPLAY} onDark />
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <FooterCol
            heading="Tools"
            current={current}
            links={[
              { route: 'home', label: 'Word Counter' },
              { route: 'character-counter', label: 'Character Counter' },
              { route: 'case-converter', label: 'Case Converter' },
              { route: 'tool-words-to-pages', label: 'Words to Pages Converter' },
              { route: 'tool-sentence-counter', label: 'Sentence Counter' },
              { route: 'tool-paragraph-counter', label: 'Paragraph Counter' },
              { route: 'tool-reading-time', label: 'Reading Time Calculator' },
              { route: 'tool-word-frequency', label: 'Word Frequency Counter' },
            ]}
          />
          <FooterCol
            heading="Guides"
            current={current}
            links={[
              {
                route: 'guide-essay-word-count',
                label: 'How to count words for an essay',
              },
              {
                route: 'guide-character-limits',
                label: 'Character limits for X, LinkedIn & Instagram',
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
            ]}
          />
          <FooterCol
            heading="Company"
            current={current}
            links={[
              { route: 'about', label: 'About JustWordCount' },
              { route: 'contact', label: 'Contact' },
              { route: 'privacy', label: 'Privacy Policy' },
              { route: 'terms', label: 'Terms of Use' },
              { route: 'disclaimer', label: 'Disclaimer' },
              { route: 'cookie-policy', label: 'Cookie Policy' },
            ]}
          />
        </div>
        <div className="mt-8 border-t border-white/15 pt-6 text-sm leading-relaxed text-peri">
          <p>
            Free tools, no sign-up. All counting happens in your browser —
            your text is never uploaded or shared; the counter saves a copy
            only in your browser.
          </p>
          <p className="mt-2 text-white/60">
            © 2026 JustWordCount, operated by Muhammad Mansoor Haidar, H3, Johar Town, Lahore, Pakistan — count words and characters online, free.
          </p>
        </div>
      </div>
    </footer>
  );
}
