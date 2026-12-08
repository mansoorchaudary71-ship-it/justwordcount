import { PAGE_FAQS, PAGES } from '../data/pages';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
import GuideSection from '../components/GuideSection';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

export default function GuideNovelPage() {
  const meta = PAGES['guide-novel-word-count'];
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
        <WordCounterTool
          limitsHeading="Character limits for writers"
          densityHeading="Keyword density in your manuscript"
        />
      </div>

      <GuideSection id="novel-heading" heading="Typical novel lengths by type">
        <p>
          These are the ranges publishers and writing guides most often
          publish. They are conventions, not rules — a great book can be
          shorter or longer — but if you are aiming at a publisher, landing
          inside the range for your type makes the book an easier sell:
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Type
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Typical words
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Picture book', '500–1,000'],
                ['Middle grade', '20,000–55,000'],
                ['Young adult', '50,000–80,000'],
                ['Novella', '20,000–50,000'],
                ['General / literary fiction', '70,000–100,000'],
                ['Mystery / thriller', '70,000–90,000'],
                ['Romance', '70,000–100,000'],
                ['Science fiction & fantasy', '90,000–120,000'],
                ['Epic / saga', '120,000+'],
              ].map(([type, words]) => (
                <tr key={type}>
                  <td className="px-4 py-3">{type}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{words}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          First novels do best at 70,000–100,000 words in most genres.
          Very long debuts are a harder sell: they cost more to print and
          edit, and they ask a new reader to commit more time to an unknown
          author. The 50,000-word NaNoWriMo target is a short novel — a
          fine first draft, usually grown in revision.
        </p>
      </GuideSection>

      <GuideSection id="short-heading" heading="Short stories, novelettes and flash fiction">
        <p>
          Shorter forms have their own ranges, and the lines between them
          are the ones magazines and contests actually use:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Flash fiction:</strong> under 1,000 words — one scene,
            one idea.
          </li>
          <li>
            <strong>Short story:</strong> 1,000–7,500 words. Most literary
            magazines want stories under 5,000 words, so check the
            magazine&apos;s limit before you submit.
          </li>
          <li>
            <strong>Novelette:</strong> 7,500–17,500 words — too long for
            most magazines, too short to sell on its own.
          </li>
          <li>
            <strong>Novella:</strong> 20,000–50,000 words — a short novel
            with one main thread and few subplots.
          </li>
        </ul>
        <p>
          The gap between 17,500 and 20,000 words is the awkward middle:
          too long for a short-story market, too short for a novella
          market. If your story lands there, it usually wants either
          cutting or growing.
        </p>
      </GuideSection>

      <GuideSection id="paragraph-heading" heading="How many words in a paragraph?">
        <p>
          Typically 100–200 words, or about 3–8 sentences. There is no
          rule — a paragraph is one idea, so it ends when the idea ends.
          A single-sentence paragraph is fine for emphasis, and a
          300-word paragraph is fine when the idea needs it. Online
          writing runs shorter than print: short blocks are easier to
          read on a screen, so blog posts and web articles often use
          paragraphs of 50–100 words.
        </p>
      </GuideSection>

      <GuideSection id="book-heading" heading="How many words in a book?">
        <p>
          It depends on the book. A novel is 70,000–120,000 words, but a
          non-fiction book can be anything from 30,000 words for a short
          practical guide to 150,000 for a history or biography. A
          children&apos;s picture book is 500–1,000 words; a poetry
          collection is counted in pages, not words. “How many words in a
          book” has no single answer — the type of book is the answer.
          Paste your draft into the counter above to see where yours
          stands, and check the table for the range your type usually
          lands in.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-novel-word-count']}
        heading="Frequently asked questions about novel word counts"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Working out the length of something shorter? See{' '}
        <a
          href={hrefFor('guide-words-per-page', 'guide-novel-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          how many words fit on a page
        </a>{' '}
        or{' '}
        <a
          href={hrefFor('guide-essay-word-count', 'guide-novel-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          how to count words for an essay
        </a>
        .
      </p>

      <RelatedLinks current="guide-novel-word-count" />
    </>
  );
}
