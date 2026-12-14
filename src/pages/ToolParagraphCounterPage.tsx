import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import ParagraphCounterTool from '../components/ParagraphCounterTool';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function ToolParagraphCounterPage() {
  const meta = PAGES['tool-paragraph-counter'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="para" />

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
          Watch the line break. A single line break starts a new count
          here, exactly as a blank line does, because the counter reads
          non-empty lines. If your count looks high, check for wrapped
          lines copied from a PDF; if it looks low, check for paragraphs
          separated by indentation instead of line breaks, and add the
          breaks before you count again.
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

      
      <GuideSection id="line-rule-heading" heading="Count lines first, then judge paragraphs">
        <p>
          The rule here is mechanical, and knowing it saves you a puzzling
          recount: every non-empty line counts as one paragraph. A sample
          with a first line, a blank line, a second line, a third line
          straight after it, two blank lines and a fourth line counts as
          four paragraphs, because four lines carry words. A single line
          break starts a new count just as a blank line does; blank lines
          themselves add nothing, however many you stack.
        </p>
        <p>
          That rule matches how plain text stores paragraphs, and it
          explains most disagreements with other tools. A document that
          separates paragraphs with indentation instead of line breaks
          pastes as fewer lines, so the count reads low. A document copied
          from a PDF often breaks every printed line, so the count reads
          high and the average words per paragraph collapses. When either
          happens, fix the line breaks in your paste — join wrapped lines,
          break where a new idea starts — and count again. The{' '}
          <a href={hrefFor('home', 'tool-paragraph-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          uses the same line rule, so its paragraph figure and this page
          always agree on the same text.
        </p>
      </GuideSection>

      <GuideSection id="screen-print-heading" heading="Set paragraph length for screen or print">
        <p>
          Print tolerates longer paragraphs because the page holds still
          and the eye tracks a column. Screens reward shorter blocks:
          readers scan, lose their place after an interruption, and return
          to a wall of text with no handhold. If you publish online, break
          a paragraph when the idea turns, even if print would keep it
          whole, and let a one-sentence paragraph carry a point you want
          remembered. If you submit an essay, follow the shape your course
          expects instead — markers read structure as part of the argument,
          and the{' '}
          <a href={hrefFor('guide-essay-word-count', 'tool-paragraph-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            essay word-count guide
          </a>{' '}
          shows how paragraph shape and word target interact.
        </p>
        <p>
          Use the average as a smoke alarm, not a verdict. An average near
          your target can hide one huge paragraph beside several tiny
          ones, so open the breakdown and read the longest block first.
          Split it where a new claim, example or objection begins. Then
          check the{' '}
          <a href={hrefFor('tool-sentence-counter', 'tool-paragraph-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            sentence counter
          </a>{' '}
          for the same passage: long paragraphs built from long sentences
          need both cuts, while long paragraphs built from short sentences
          usually need only a break.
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

      <Sources
        verified={true}
        items={[
          { label: "Paragraph line rule and examples — tested against this site's counter on 14 December 2026" },
        ]}
      />

    </>
  );
}
