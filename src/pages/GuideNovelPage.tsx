import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import Sources from '../components/Sources';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

const linkClass =
  'font-medium text-royal hover:text-navy hover:underline';

export default function GuideNovelPage() {
  const meta = PAGES['guide-novel-word-count'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="book" />

      <div className="mt-6">
        <WordCounterTool
          limitsHeading="Character limits for a book blurb"
          densityHeading="Repeated words in your manuscript"
        />
      </div>

      <GuideSection id="definition-heading" heading="The formal line: a novel starts at 40,000 words">
        <p>
          You need two different answers, and mixing them causes most
          confusion. The Hugo Award categories draw formal lines:
          short story under 7,500 words, novelette from 7,500, novella
          from 17,500, and novel from 40,000. A publisher, contest or
          course can set a different submission range, so you follow the
          rules of the place you send the work.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Form</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Hugo category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Short story', 'Under 7,500 words'],
                ['Novelette', '7,500 to under 17,500 words'],
                ['Novella', '17,500 to under 40,000 words'],
                ['Novel', '40,000 words or more'],
              ].map(([form, range]) => (
                <tr key={form}>
                  <td className="px-4 py-3 font-semibold text-ink">{form}</td>
                  <td className="px-4 py-3">{range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection id="genre-heading" heading="Planning ranges by genre and age group">
        <p>
          Boston Public Library publishes manuscript estimates and tells
          you to double-check them with each publisher. Use its ranges
          to choose a drafting target, not to declare a finished book
          invalid. A complete 62,000-word mystery can work even though
          the table places mystery near 80,000; you simply know that
          some editors may ask for more depth.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Kind of book</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Planning range</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Picture book', '500–700 words'],
                ['Middle grade', '30,000–50,000 words'],
                ['Young adult', '50,000–80,000 words'],
                ['General novel', '50,000–110,000 words'],
                ['Romance', '65,000–80,000 words'],
                ['Literary fiction', '80,000–100,000 words'],
                ['Fantasy', '90,000–100,000 words'],
                ['Science fiction', '90,000–125,000 words'],
                ['Historical fiction', '100,000–150,000 words'],
              ].map(([kind, range]) => (
                <tr key={kind}>
                  <td className="px-4 py-3">{kind}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Count a chapter or a whole draft in the{' '}
          <a href={hrefFor('home', 'guide-novel-word-count')} className={linkClass}>
            word counter
          </a>{' '}
          before you judge it. Paste text in sections when your file runs
          long, add the section totals, and keep a running record by
          chapter so revision cuts show up immediately.
        </p>
      </GuideSection>

      <GuideSection id="worked-example-heading" heading="Worked example: plan an 80,000-word draft">
        <p>
          Pick 80,000 words as a test target. Twenty chapters give you a
          4,000-word chapter average. A 1,000-word daily habit gives you
          80 writing days, while 500 words a day stretches drafting to
          160 writing days. At 250 words per double-spaced manuscript
          page, the finished draft runs about 320 manuscript pages.
        </p>
        <p>
          Now test a shortfall. Your outline holds 14 chapters at the
          same 4,000-word average, so you project 56,000 words. You need
          six more average chapters, a deeper subplot, or a lower target
          that still fits your genre. The{' '}
          <a href={hrefFor('guide-write-1000-words', 'guide-novel-word-count')} className={linkClass}>
            guide to writing 1,000 words
          </a>{' '}
          turns that daily habit into session time, and the{' '}
          <a href={hrefFor('guide-words-per-page', 'guide-novel-word-count')} className={linkClass}>
            words-per-page guide
          </a>{' '}
          explains the manuscript-page sum.
        </p>
      </GuideSection>

      <GuideSection id="paragraph-chapter-heading" heading="Paragraphs and chapters inside the total">
        <p>
          Treat paragraph length as a pacing choice. Short paragraphs
          speed a scene and suit dialogue; longer paragraphs slow the
          reader and hold reflection or description. Check the shape of
          a chapter with the{' '}
          <a href={hrefFor('tool-paragraph-counter', 'guide-novel-word-count')} className={linkClass}>
            paragraph counter
          </a>
          , then read the pages aloud before you force every block to
          one size.
        </p>
        <p>
          Chapter averages work the same way. A thriller can use brief
          chapters to raise pace, while a historical novel can sustain
          longer chapters around a journey or a battle. You judge the
          pattern across the book, not one chapter in isolation.
        </p>
      </GuideSection>

      <GuideSection id="mistakes-heading" heading="Length mistakes to avoid">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>You pad a complete novella.</strong> A tight
            32,000-word story gains nothing from 10,000 words of repeated
            travel or backstory; sell or submit it as the form it is.
          </li>
          <li>
            <strong>You copy an epic target for a debut.</strong> A long
            target raises your drafting and revision load, so justify
            every subplot before you aim beyond your genre range.
          </li>
          <li>
            <strong>You count only polished chapters.</strong> Notes,
            deleted scenes and duplicate drafts inflate your sense of
            progress. Count the manuscript file you would actually send.
          </li>
          <li>
            <strong>You ignore the submission page.</strong> A publisher
            range beats a general table every time, so check it before
            you restructure a finished draft.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="over-under-heading" heading="Bring an overlong or short draft into range">
        <p>
          Cut structure first when you run over. Merge two characters
          who perform one job, remove a subplot that leaves the ending
          unchanged, and start scenes later. Recount after each removal;
          deleting one average 4,000-word chapter from an 88,000-word
          draft brings you to 84,000 without touching your voice.
        </p>
        <p>
          Expand causes and consequences when you run under. Give your
          protagonist a harder choice, let an early decision damage a
          later plan, or add a subplot that collides with the main
          goal. Avoid long explanations that pause the story. If the
          book still completes below range, rename the target and polish
          it as a novella rather than stretching thin material.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-novel-word-count']}
        heading="Questions about fiction length"
      />

      <Sources
        verified
        items={[
          {
            label:
              'Hugo Award categories — novel 40,000+, novella 17,500–40,000, novelette 7,500–17,500, short story under 7,500 words',
            href: 'https://www.thehugoawards.org/hugo-categories/',
          },
          {
            label:
              'Boston Public Library manuscript word-count guide — genre and age-group planning estimates; check each publisher',
            href: 'https://guides.bpl.org/WritingFiction/publishing',
          },
        ]}
      />
    </>
  );
}
