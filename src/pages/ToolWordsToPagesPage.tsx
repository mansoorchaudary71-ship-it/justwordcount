import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import WordsToPagesTool from '../components/WordsToPagesTool';
import { hrefFor } from '../components/Header';

export default function ToolWordsToPagesPage() {
  const meta = PAGES['tool-words-to-pages'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="pages" />

      <div className="mt-6">
        <WordsToPagesTool />
      </div>

      <GuideSection id="how-heading" heading="How the conversion works">
        <p>
          A page is not a fixed number of words — it depends on spacing,
          font and margins. This converter uses the figures most writing
          guides publish: about 250 words per double-spaced page and
          about 500 per single-spaced page, for 12pt Times New Roman with
          1-inch margins. If your formatting is different, change the
          words-per-page figure and the answer follows. The full tables
          and the reasons behind the numbers are in the{' '}
          <a
            href={hrefFor('guide-words-per-page', 'tool-words-to-pages')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            how many words per page guide
          </a>
          .
        </p>
      </GuideSection>

      <GuideSection id="how-to-use-heading" heading="How to use the words-to-pages converter">
        <ol className="list-decimal space-y-2 pl-5">
          {HOWTO_STEPS['tool-words-to-pages']!.map((step) => (
            <li key={step.name}>
              <strong>{step.name}:</strong> {step.text}
            </li>
          ))}
        </ol>
      </GuideSection>

      <GuideSection id="reverse-heading" heading="Pages to words — the reverse conversion">
        <p>
          The converter works both ways. Switch to the “Pages → Words”
          tab, enter a page count, and it tells you the words — 4
          double-spaced pages is about 1,000 words, and 10 single-spaced
          pages is about 5,000. That is the direction to use when an
          assignment says “5 pages” and you need to know how much writing
          that actually is, or when a publisher asks for a manuscript
          length in pages and you have been drafting in words.
        </p>
        <p>
          The same words-per-page figure drives both directions, and it
          changes with the spacing you pick: switching from double to
          single spacing halves the page count for the same words, and
          doubles the words for the same pages. The full tables and the
          reasons behind the numbers are in the{' '}
          <a
            href={hrefFor('guide-words-per-page', 'tool-words-to-pages')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            how many words per page guide
          </a>
          .
        </p>
      </GuideSection>

      <GuideSection id="common-heading" heading="Common conversions at a glance">
        <p>
          The counts people ask for most, at the standard figures — try
          any of them in the converter above:
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Words
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Double-spaced
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Single-spaced
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['750', '3 pages', '1½ pages'],
                ['1,000', '4 pages', '2 pages'],
                ['2,000', '8 pages', '4 pages'],
                ['3,000', '12 pages', '6 pages'],
                ['5,000', '20 pages', '10 pages'],
              ].map(([words, double, single]) => (
                <tr key={words}>
                  <td className="px-4 py-3 font-semibold text-ink">{words}</td>
                  <td className="px-4 py-3">{double}</td>
                  <td className="px-4 py-3">{single}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection id="fraction-heading" heading="What a fraction of a page means">
        <p>
          Not every word count divides neatly. 300 words at 250 per
          double-spaced page is 1.2 pages — a page and a fifth — and the
          converter shows it exactly like that, rounded to one decimal
          place. A fraction is not a rounding error: it is the honest
          answer when the text runs past the last full page. If an
          assignment asks for whole pages, round up — 1.2 pages means you
          need 2 pages of paper, even though only a fifth of the second
          one is filled.
        </p>
        <p>
          The same applies in reverse. 1½ pages double-spaced is about
          375 words (1.5 × 250), and the converter gives you that number
          when you switch to “Pages → Words”. If the figure it gives ends
          in a half or a quarter, that is the arithmetic, not a mistake —
          a page count is an estimate, and the words-per-page figure you
          chose is doing the estimating.
        </p>
      </GuideSection>

      
      <GuideSection id="convention-heading" heading="Treat 250 and 500 as a convention">
        <p>
          Nobody measured your page. The 250-words double-spaced and
          500-words single-spaced figures come from the typewriter era,
          when a page of monospaced type held a predictable number of
          characters, and word processors kept the rule because teachers
          and editors already planned with it. At 12-point Times New Roman
          with one-inch margins it still lands close enough to plan a
          draft: 1,000 words make four double-spaced pages or two
          single-spaced pages, and 2,500 words make ten double-spaced
          pages.
        </p>
        <p>
          Your formatting moves the real figure. A wider font, larger type
          or broader margins fit fewer words; dialogue, headings, lists
          and block quotes waste vertical space that prose fills. That is
          why the converter lets you change the words-per-page figure:
          type one full page in your own formatting, count it in the{' '}
          <a href={hrefFor('home', 'tool-words-to-pages')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>
          , and enter your measured figure here for every later estimate.
          A measured 300 words per page turns a 10,000-word draft into
          about 33 pages instead of 40, a difference worth knowing before
          you promise a length.
        </p>
      </GuideSection>

      <GuideSection id="plan-heading" heading="Plan the draft from the page limit">
        <p>
          Work backwards when a brief sets pages. Four double-spaced pages
          ask for roughly 1,000 words, so you can budget an introduction,
          three body sections and a conclusion against that total before
          you write a line. The reverse mode does this arithmetic for any
          limit: enter the pages, keep the spacing honest, and read the
          word target. Then check the target against the{' '}
          <a href={hrefFor('guide-essay-word-count', 'tool-words-to-pages')} className="font-medium text-royal hover:text-navy hover:underline">
            essay word-count guide
          </a>{' '}
          if the brief also names words, because the word limit usually
          governs when the two disagree.
        </p>
        <p>
          Fractions tell you how much room remains. A result of 4.9 pages
          means your text nearly fills a fifth page, so a small cut can
          pull it back to four; a result of 4.1 pages means a short spill
          that a tighter introduction can absorb. The converter rounds
          its display to one decimal place, so treat the last tenth as
          guidance rather than a measurement. For the fuller table of
          common conversions and the formatting behind them, read{' '}
          <a href={hrefFor('guide-words-per-page', 'tool-words-to-pages')} className="font-medium text-royal hover:text-navy hover:underline">
            how many words fit on a page
          </a>
          .
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['tool-words-to-pages']}
        heading="Frequently asked questions about the words-to-pages converter"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Checking the text itself? Use the{' '}
        <a
          href={hrefFor('home', 'tool-words-to-pages')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          free word counter
        </a>{' '}
        or count the sentences with the{' '}
        <a
          href={hrefFor('tool-sentence-counter', 'tool-words-to-pages')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          sentence counter
        </a>
        .
      </p>

      <Sources
        updated="14 December 2026"
        items={[
          { label: "250 double-spaced / 500 single-spaced words per page — a long-standing planning convention at 12pt Times New Roman with 1-inch margins, not a measurement; measure your own formatting for an exact figure" },
        ]}
      />

    </>
  );
}
