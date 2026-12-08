import { PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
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
