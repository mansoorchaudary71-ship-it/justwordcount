import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import ParagraphCounterTool from '../components/ParagraphCounterTool';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function ToolParagraphCounterPage() {
  const meta = PAGES['tool-paragraph-counter'];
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
        <ParagraphCounterTool />
      </div>

      <Reveal className="mt-12">
        <section aria-labelledby="how-to-use">
          <h2
            id="how-to-use"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            How to use the paragraph counter
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <ol className="list-decimal space-y-2 pl-5">
              {HOWTO_STEPS['tool-paragraph-counter']!.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
            <p>
              The counts update as you type. Nothing you paste is
              uploaded or stored — the counting happens in your browser.
            </p>
          </div>
        </section>
      </Reveal>

      <GuideSection id="how-counted-heading" heading="How paragraphs are counted">
        <p>
          A paragraph is a non-empty line: every line with words counts as
          one paragraph, and blank lines separate them. A line with only
          spaces does not count, and two blank lines between paragraphs
          count the same as one. That is the rule most free counters use,
          and it is all a paragraph word counter does: it counts blocks,
          not ideas. It matches how the{' '}
          <a
            href={hrefFor('home', 'tool-paragraph-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            word counter
          </a>{' '}
          counts paragraphs alongside words.
        </p>
        <p>
          Watch the line break. A single line break with no blank line
          does not start a new paragraph here — the text is one block
          until a blank line appears. If your count looks low, check for
          missing blank lines: pasting from a document that uses single
          spacing can join paragraphs that were separate on the page —
          and to count paragraphs in a document like that, add the blank
          lines first.
        </p>
      </GuideSection>

      <GuideSection id="what-counts-heading" heading="What counts as a paragraph?">
        <p>
          Anything with words in it, on its own line. A heading counts if
          it sits on its own line, and so does a single bullet point — the
          counter cannot tell a heading from a paragraph, it only sees
          lines. If you want the paragraph count of the body text only,
          paste the body without the headings.
        </p>
        <p>
          Lists need the same care. A bulleted list with five items on
          five lines counts as five paragraphs here, even though a reader
          sees one list. If your document is mostly lists, the paragraph
          count will read high — the word count and the average words per
          paragraph are the numbers to watch instead.
        </p>
      </GuideSection>

      <GuideSection id="how-long-heading" heading="How long should a paragraph be?">
        <p>
          Typically 100–200 words, or about 3–8 sentences. There is no
          rule — a paragraph is one idea, so it ends when the idea ends.
          A single-sentence paragraph is fine for emphasis, and a 300-word
          paragraph is fine when the idea needs it. Online writing runs
          shorter than print: short blocks are easier to read on a
          screen, so blog posts and web articles often use paragraphs of
          50–100 words.
        </p>
        <p>
          The average words per paragraph above is the quick check. If
          your average is over 200, your paragraphs are probably doing
          too much each — split them where the idea changes. If it is
          under 50, you may be splitting too often. The breakdown shows
          the longest paragraph first, so the one that needs splitting is
          easy to find.
        </p>
      </GuideSection>

      <GuideSection id="edit-heading" heading="How to use the paragraph count to edit">
        <p>
          Start with the longest paragraph in the breakdown. Read it and
          find where the idea changes — that is where the split goes.
          Splitting one long paragraph usually does more for readability
          than trimming words all over, because a wall of text puts
          readers off before they read it.
        </p>
        <p>
          Then look at the shape of the whole piece. A page of nothing
          but short paragraphs reads choppy, and a page of two long ones
          reads heavy — the aim is a mix, with short paragraphs for
          punch and longer ones where an idea needs room. When the shape
          looks right, check the sentences inside them with the{' '}
          <a
            href={hrefFor('tool-sentence-counter', 'tool-paragraph-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            sentence counter
          </a>
          , which marks the longest sentence the same way.
        </p>
      </GuideSection>

      <GuideSection id="why-breaks-heading" heading="Why paragraph breaks matter for readers">
        <p>
          Readers do not read a page — they scan it. Paragraph breaks
          are the landmarks they scan for: each break is a small pause
          and a promise that a new idea is starting. A page with no
          breaks looks like work, and many readers simply leave. Short
          paragraphs are not dumbing down; they are signposts.
        </p>
        <p>
          That is also why the count matters for essays and articles
          with a page target: a 1,000-word essay in 10 paragraphs reads
          very differently from the same 1,000 words in 3 long ones.
          If you are checking a piece against a page target, the{' '}
          <a
            href={hrefFor('guide-words-per-page', 'tool-paragraph-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            words-per-page guide
          </a>{' '}
          explains how words turn into pages — and the{' '}
          <a
            href={hrefFor('guide-novel-word-count', 'tool-paragraph-counter')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            novel word-count guide
          </a>{' '}
          gives the typical paragraph length for longer writing.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['tool-paragraph-counter']}
        heading="Frequently asked questions about the paragraph counter"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Want the full picture? The{' '}
        <a
          href={hrefFor('home', 'tool-paragraph-counter')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          word counter
        </a>{' '}
        shows sentences and paragraphs alongside words.
      </p>

      <RelatedLinks current="tool-paragraph-counter" />
    </>
  );
}
