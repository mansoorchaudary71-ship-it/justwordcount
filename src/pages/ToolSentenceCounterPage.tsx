import { PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import GuideSection from '../components/GuideSection';
import SentenceCounterTool from '../components/SentenceCounterTool';
import { hrefFor } from '../components/Header';

export default function ToolSentenceCounterPage() {
  const meta = PAGES['tool-sentence-counter'];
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
        <SentenceCounterTool />
      </div>

      <GuideSection id="how-heading" heading="How sentences are counted">
        <p>
          A sentence ends at a full stop, exclamation mark or question
          mark. Text with no terminator but with words counts as one
          sentence. Abbreviations like “Mr.” are not special-cased — they
          count as sentence ends, which is how most free counters behave.
          The average words per sentence is a useful readability signal:
          most plain-English guides suggest keeping it under 20 words,
          and the breakdown below shows your longest sentence so run-ons
          are easy to find.
        </p>
        <p>
          If your average is high, start with the longest sentences in the
          breakdown — splitting one long sentence usually does more than
          trimming words all over. Short sentences are not a goal on their
          own, though: a mix of short and long sentences reads best.
        </p>
      </GuideSection>

      <p className="mt-8 text-sm leading-relaxed text-body">
        Want the full picture? The{' '}
        <a
          href={hrefFor('home', 'tool-sentence-counter')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          word counter
        </a>{' '}
        shows reading ease and keyword density for the same text, and the{' '}
        <a
          href={hrefFor('guide-essay-word-count', 'tool-sentence-counter')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          essay word-count guide
        </a>{' '}
        explains what counts as a word.
      </p>

      <RelatedLinks current="tool-sentence-counter" />
    </>
  );
}
