import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import WordsToPagesTool from '../components/WordsToPagesTool';
import { hrefFor } from '../components/Header';

export default function ToolWordsToPagesPage() {
  const meta = PAGES['tool-words-to-pages'];
  return (
    <>
      <div className="hero-panel px-5 py-7 sm:px-8 sm:py-9">
        <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
          {meta.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
          {meta.intro}
        </p>
      </div>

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

      <RelatedLinks current="tool-words-to-pages" />
    </>
  );
}
