import { PAGE_FAQS, PAGES } from '../data/pages';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
import GuideSection from '../components/GuideSection';
import WordsToPagesTool from '../components/WordsToPagesTool';
import { hrefFor } from '../components/Header';

export default function GuideWordsPerPage() {
  const meta = PAGES['guide-words-per-page'];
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

      <GuideSection id="common-heading" heading="Common word counts in pages">
        <p>
          With the standard figures — 250 words per double-spaced page,
          500 per single-spaced page — the counts people ask for most work
          out like this:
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
                ['250', '1 page', '½ page'],
                ['500', '2 pages', '1 page'],
                ['1,000', '4 pages', '2 pages'],
                ['1,500', '6 pages', '3 pages'],
                ['2,000', '8 pages', '4 pages'],
                ['2,500', '10 pages', '5 pages'],
                ['5,000', '20 pages', '10 pages'],
                ['10,000', '40 pages', '20 pages'],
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
        <p>
          Teachers and editors usually mean double-spaced pages when they
          give a page count, because double spacing leaves room for
          comments. If a brief says “5 pages” without saying which spacing,
          ask — the word count doubles either way.
        </p>
      </GuideSection>

      <GuideSection id="changes-heading" heading="What changes the number?">
        <p>
          The 250/500 figures assume 12pt Times New Roman with 1-inch
          margins on letter or A4 paper. Change any of those and the number
          moves:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Font size:</strong> 11pt fits roughly 10% more words
            per page than 12pt; 14pt fits roughly 15% fewer.
          </li>
          <li>
            <strong>Font:</strong> a wide font like Verdana fits fewer
            words than a narrow one like Times New Roman at the same size.
          </li>
          <li>
            <strong>Margins:</strong> narrow margins fit more words;
            wide margins fit fewer.
          </li>
          <li>
            <strong>Paragraph spacing and headings:</strong> short
            paragraphs, headings and blank lines all eat space without
            adding words, so a page of dialogue or lists holds fewer words
            than a page of solid prose.
          </li>
        </ul>
        <p>
          That is why the converter above lets you change the
          words-per-page figure: if you know your formatting is different,
          adjust it and the answer follows.
        </p>
      </GuideSection>

      <GuideSection id="which-heading" heading="Words or pages — which should you use?">
        <p>
          Word counts are the honest measure; page counts are a guess that
          depends on formatting. That is why assignments, publishers and
          magazines almost always give a word count, not a page count. If
          you are given pages, convert them with the tool above — and if
          you are given words, use the{' '}
          <a
            href={hrefFor('home', 'guide-words-per-page')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            free word counter
          </a>{' '}
          to check your text as you write.
        </p>
      </GuideSection>

      <GuideSection id="own-formatting-heading" heading="How to work out words per page for your own formatting">
        <p>
          The 250/500 figures assume one specific setup. If yours is
          different, measure it instead of guessing: take one full page of
          your document — a page of solid prose, not a page of headings
          and lists — paste it into the{' '}
          <a
            href={hrefFor('home', 'guide-words-per-page')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            free word counter
          </a>
          , and read the word count. That is your words per page. Type
          that number into the{' '}
          <a
            href={hrefFor('tool-words-to-pages', 'guide-words-per-page')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            words-to-pages converter
          </a>{' '}
          and every conversion from then on uses your formatting, not the
          standard figures.
        </p>
        <p>
          The number will move a little from page to page — dialogue,
          lists and short paragraphs all hold fewer words than solid
          prose — so measure two or three pages and take the middle
          figure. For a manuscript, the honest answer is always a range,
          not a single number.
        </p>
      </GuideSection>

      <GuideSection id="double-spacing-heading" heading="Why teachers ask for double spacing">
        <p>
          Double spacing is not about the words — it is about the marking.
          A double-spaced page leaves a blank line between every line of
          text, which is where a teacher writes comments and corrections.
          That is why school and college essays are almost always
          double-spaced, and why a page count without a spacing is
          meaningless: the same essay is twice as many pages
          double-spaced as single-spaced.
        </p>
        <p>
          It also makes long text easier to read on paper, because the eye
          finds the next line faster when the lines are further apart.
          Manuscripts sent to publishers are double-spaced for the same
          reason — an editor needs room to mark the page. If a brief asks
          for double spacing, do not single-space it to save paper: the
          marker will notice, and the page count will be wrong.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-words-per-page']}
        heading="Frequently asked questions about words per page"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Need the converter on its own? Use the{' '}
        <a
          href={hrefFor('tool-words-to-pages', 'guide-words-per-page')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          words-to-pages converter
        </a>{' '}
        — or check how long a piece takes to write in the{' '}
        <a
          href={hrefFor('guide-write-1000-words', 'guide-words-per-page')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          how long to write 1,000 words
        </a>{' '}
        guide.
      </p>

      <RelatedLinks current="guide-words-per-page" />
    </>
  );
}
