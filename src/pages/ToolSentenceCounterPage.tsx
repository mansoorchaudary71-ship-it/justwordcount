import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import SentenceCounterTool from '../components/SentenceCounterTool';
import { hrefFor } from '../components/Header';

export default function ToolSentenceCounterPage() {
  const meta = PAGES['tool-sentence-counter'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="sentence" />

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

      
      <GuideSection id="false-ends-heading" heading="Spot the full stops that are not sentence ends">
        <p>
          This counter splits on every full stop, exclamation mark and
          question mark, so punctuation inside a sentence can inflate your
          count. “Mr. Smith and Dr. Jones met at 3.30 p.m. in Washington,
          D.C.” is one sentence to a reader and seven to the counter,
          because each abbreviation and the decimal point look like an
          ending. A price does the same work: one sentence about a rise of
          3.5 percent counts as two. Web and email addresses add their own
          dots, so a line asking you to visit a site or email an address
          can count as three sentences before you write a second thought.
        </p>
        <p>
          You still get a useful edit from a count like that, as long as
          you read it as a ceiling. If your text carries many titles,
          decimals or links, your true sentence count sits below the
          number shown and your true average sentence length sits above
          it. Compare drafts with the same habits and the trend stays
          honest: split a long sentence and the average falls, join two
          short ones and it rises. For a clean check, paste a passage
          without abbreviations and read the breakdown line by line.
        </p>
      </GuideSection>

      <GuideSection id="rhythm-heading" heading="Shape the rhythm, not just the average">
        <p>
          Read your breakdown from longest to shortest and ask what each
          long sentence carries. A long sentence that stacks conditions,
          exceptions and a conclusion asks your reader to hold too much at
          once; split it where the subject changes. A long sentence that
          lists three parallel items often reads fine, because the pattern
          carries the reader. Length alone never convicts a sentence —
          the breakdown simply shows you where to look first.
        </p>
        <p>
          Then check the short end. A run of five-word sentences can feel
          clipped in an essay and perfect in instructions, where each step
          deserves its own line. Dialogue, headings and captions pull the
          average down without telling you anything about your prose, so
          paste body text on its own when you judge an essay or article.
          Pair the sentence view with the{' '}
          <a href={hrefFor('tool-paragraph-counter', 'tool-sentence-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            paragraph counter
          </a>{' '}
          to see whether short sentences also mean short paragraphs, and
          with the{' '}
          <a href={hrefFor('home', 'tool-sentence-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          for the readability scores those sentence lengths produce. Text
          with no ending mark at all still counts as one sentence here, so
          a heading pasted alone never reads as zero.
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

      <Sources
        verified={true}
        items={[
          { label: "Sentence-splitting examples — tested against this site's counter on 14 December 2026" },
        ]}
      />

    </>
  );
}
