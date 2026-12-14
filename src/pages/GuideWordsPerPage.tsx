import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import Sources from '../components/Sources';
import WordsToPagesTool from '../components/WordsToPagesTool';
import { hrefFor } from '../components/Header';

const linkClass =
  'font-medium text-royal hover:text-navy hover:underline';

export default function GuideWordsPerPage() {
  const meta = PAGES['guide-words-per-page'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="page" />

      <div className="mt-6">
        <WordsToPagesTool />
      </div>

      <GuideSection id="spacing-table-heading" heading="Words per page by line spacing">
        <p>
          Start with spacing, because spacing decides which estimate you
          use. Double spacing leaves a blank line between text lines, so
          you plan at 250 words per page. Single spacing packs roughly
          twice as many lines onto the sheet, so you plan at 500. At
          1.5 spacing, divide 500 by 1.5 and plan at about 333 words.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Spacing</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Planning figure</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">1,000 words</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Double-spaced', 'About 250 words', 'About 4 pages'],
                ['1.5-spaced', 'About 333 words', 'About 3 pages'],
                ['Single-spaced', 'About 500 words', 'About 2 pages'],
              ].map(([spacing, figure, pages]) => (
                <tr key={spacing}>
                  <td className="px-4 py-3 font-semibold text-ink">{spacing}</td>
                  <td className="px-4 py-3">{figure}</td>
                  <td className="px-4 py-3">{pages}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Purdue OWL gives the academic setup behind the double-spaced
          figure: standard 8.5 by 11 inch paper, double-spaced text, a
          legible 12pt font such as Times New Roman, and 1-inch margins.
          Change that setup and you change the page, even when every word
          stays put.
        </p>
      </GuideSection>

      <GuideSection id="conversion-table-heading" heading="Convert common counts without a calculator">
        <p>
          Divide your word count by 250 for double-spaced pages or by 500
          for single-spaced pages. Reverse the sum when a brief gives you
          pages: multiply double-spaced pages by 250, or single-spaced
          pages by 500, and you get the word target you need to plan.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Words</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Double-spaced</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Single-spaced</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['500', '2 pages', '1 page'],
                ['750', '3 pages', '1.5 pages'],
                ['1,500', '6 pages', '3 pages'],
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
          Worked example: your brief asks for 6 double-spaced pages. You
          multiply 6 by 250 and plan a 1,500-word draft. Your draft then
          reaches 1,800 words, so the estimate puts you at 7.2 pages and
          tells you to cut about 300 words before formatting surprises
          you. Run the same sum in the{' '}
          <a href={hrefFor('tool-words-to-pages', 'guide-words-per-page')} className={linkClass}>
            words-to-pages converter
          </a>{' '}
          when you want fractions handled for you.
        </p>
      </GuideSection>

      <GuideSection id="measure-heading" heading="Measure your own page in two minutes">
        <p>
          Your document may use a different font, narrower margins or
          short paragraphs. Measure it instead of arguing with the
          estimate. Copy one full page of ordinary prose, paste it into
          the{' '}
          <a href={hrefFor('home', 'guide-words-per-page')} className={linkClass}>
            free word counter
          </a>
          , and write down the count. Repeat the check on another full
          page, then enter the middle figure as your words per page in
          the converter above.
        </p>
        <p>
          Suppose your two pages hold 285 and 315 words. You plan at 300
          words per page, so a 1,800-word section fills about 6 of your
          pages, not the 7.2 pages predicted by the standard figure.
          Keep that measured figure for the same template only; a new
          font or margin setting needs a fresh measurement.
        </p>
      </GuideSection>

      <GuideSection id="mistakes-heading" heading="Mistakes that wreck a page estimate">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>You guess the spacing.</strong> A five-page brief
            means about 1,250 words double-spaced or 2,500 single-spaced.
            Ask before you write when the brief stays silent.
          </li>
          <li>
            <strong>You count a title page as prose.</strong> Headings,
            tables, captions and reference lists take room while adding
            few body words, so your formatted total can exceed the sum.
          </li>
          <li>
            <strong>You shrink the type.</strong> Smaller type and tight
            margins hide length on screen, but a marker who set the
            format can reject the trick and the page count still fails
            the stated setup.
          </li>
          <li>
            <strong>You treat dialogue like solid prose.</strong> Short
            spoken lines break early and waste the rest of each line, so
            fiction pages often hold fewer words than essay pages.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="over-under-heading" heading="Fix a draft that runs over or under">
        <p>
          When you run over, cut whole repeated points before you squeeze
          margins. Remove a paragraph that restates your introduction,
          shorten block quotes, and turn a wordy list into prose only
          when the brief allows that layout. Recheck the formatted file
          after each cut, because one removed heading can pull text back
          across a page break.
        </p>
        <p>
          When you run under, add evidence, an example or a limitation
          that your argument needs. Do not widen margins or enlarge type
          beyond the required format to fake length. The{' '}
          <a href={hrefFor('guide-essay-word-count', 'guide-words-per-page')} className={linkClass}>
            essay word-count guide
          </a>{' '}
          helps you expand an assignment, while the{' '}
          <a href={hrefFor('guide-novel-word-count', 'guide-words-per-page')} className={linkClass}>
            novel word-count guide
          </a>{' '}
          places a manuscript chapter inside a book-length target. For a
          job application, compare the page with the{' '}
          <a href={hrefFor('guide-resume-word-count', 'guide-words-per-page')} className={linkClass}>
            resume word-count guide
          </a>
          , where one readable page matters more than 500 exact words.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-words-per-page']}
        heading="Questions about fitting words on a page"
      />

      <Sources
        verified
        items={[
          {
            label:
              'Purdue OWL, MLA general format — 8.5×11 paper, double spacing, legible 12pt font, 1-inch margins',
            href: 'https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_general_format.html',
          },
          {
            label:
              'Boston Public Library — standard manuscript formatting averages about 250 words per page',
            href: 'https://guides.bpl.org/WritingFiction/publishing',
          },
          {
            label:
              'The 250/500 figures are planning conventions; measure your formatted page when a limit matters',
          },
        ]}
      />
    </>
  );
}
