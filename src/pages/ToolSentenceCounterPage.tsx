import { PAGE_FAQS, PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import Faq from '../components/Faq';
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

      <GuideSection id="what-shows-heading" heading="What the sentence counter shows you">
        <p>
          Paste your text and the counter shows four numbers at once: the
          sentence count, the word count, the character count, and the
          average words per sentence. Below those, the breakdown lists
          every sentence with its word count, and the longest one is
          marked — so the run-ons are the first thing you see, not
          something you have to hunt for.
        </p>
        <p>
          The average is the number to watch for readability. Most
          plain-English guides suggest keeping it under 20 words, and the
          average here is the plain mean: total words divided by total
          sentences. A high average on its own is not a problem — a
          single long sentence can lift it — which is why the breakdown
          matters more than the headline number.
        </p>
      </GuideSection>

      <GuideSection id="edit-heading" heading="How to use the sentence count to edit">
        <p>
          Start with the longest sentence in the breakdown. Splitting one
          long sentence usually does more for readability than trimming
          words all over the page — a 45-word sentence split into two
          reads better and says the same thing. Then look at the average:
          if it is well over 20, find the next few longest sentences and
          split those too.
        </p>
        <p>
          Short sentences are not a goal on their own, though. A page of
          nothing but short sentences reads choppy, and the fix for that
          is the opposite: join two short sentences with “and” or “but”,
          or turn one into a clause of the other. The aim is a mix — short
          sentences for punch, long ones for flow — and the breakdown
          shows you the mix you actually have. When the shape looks
          right, check the whole piece with the{' '}
          <a
            href={hrefFor('home', 'tool-sentence-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            word counter
          </a>{' '}
          for reading time and keyword density.
        </p>
      </GuideSection>

      <GuideSection id="fits-heading" heading="Sentences, words and paragraphs — how the counts fit together">
        <p>
          Sentences, words and paragraphs are three different ways of
          measuring the same text, and each one catches something the
          others miss. The word count tells you the length; the sentence
          count tells you the shape; the{' '}
          <a
            href={hrefFor('tool-paragraph-counter', 'tool-sentence-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            paragraph count
          </a>{' '}
          tells you the structure. A 1,000-word essay with 50 sentences averages 20
          words per sentence, and the same 1,000 words in 10 paragraphs
          reads very differently from the same words in 3 long ones.
        </p>
        <p>
          That is why the tools on this site show the counts together:
          the word counter shows sentences and paragraphs alongside words,
          and this page shows words and characters alongside sentences.
          If you are checking an essay against a limit, the{' '}
          <a
            href={hrefFor('guide-essay-word-count', 'tool-sentence-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            essay word-count guide
          </a>{' '}
          explains what counts as a word — and what markers usually
          exclude.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['tool-sentence-counter']}
        heading="Frequently asked questions about the sentence counter"
      />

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
