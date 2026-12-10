import { PAGE_FAQS, PAGES } from '../data/pages';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
import GuideSection from '../components/GuideSection';
import WritingTimeTool from '../components/WritingTimeTool';
import { hrefFor } from '../components/Header';

export default function GuideWrite1000Page() {
  const meta = PAGES['guide-write-1000-words'];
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
        <WritingTimeTool />
      </div>

      <GuideSection id="by-task-heading" heading="1,000 words, by task">
        <p>
          The task matters more than the word count. These are rough
          estimates for a writer who knows the topic — not measurements,
          and not deadlines:
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Task
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Rough time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['Typing only (40 words/min)', 'About 25 minutes'],
                ['Blog post, first draft', '1–2 hours'],
                ['School or college essay, light research', '2–3 hours'],
                ['Formal or academic writing, with sources', '3–5 hours'],
                ['Writing plus editing to a finished draft', 'Add 30–60 minutes'],
              ].map(([task, time]) => (
                <tr key={task}>
                  <td className="px-4 py-3">{task}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The typing itself is the fast part: at 40 words per minute,
          1,000 words is about 25 minutes of keystrokes. Everything else
          — deciding what to say, finding a fact, rewording a sentence —
          is where the hours go.
        </p>
      </GuideSection>

      <GuideSection id="slows-heading" heading="What slows writing down">
        <p>
          Research and indecision, not typing speed. Writers who stop
          mid-sentence to check a fact or reword a sentence lose far more
          time than slow typists do. Unfamiliar topics slow everyone down;
          a writer who knows the subject can draft twice as fast as one
          who is learning it as they go. Perfectionism is the other drag:
          editing each sentence as you write it means writing every
          sentence twice.
        </p>
      </GuideSection>

      <GuideSection id="faster-heading" heading="How to write 1,000 words faster">
        <p>
          Two habits help most people more than typing practice does.
          First, outline before you start: five minutes of notes on what
          each paragraph should say removes most of the mid-draft
          stopping. Second, draft without editing — write the whole
          1,000 words, then revise. Separating the two jobs is usually
          faster than doing both at once. And when you are done, paste
          the draft into the{' '}
          <a
            href={hrefFor('home', 'guide-write-1000-words')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            free word counter
          </a>{' '}
          to see whether you hit the count.
        </p>
      </GuideSection>

      <GuideSection id="other-counts-heading" heading="How long to write 500, 2,000 or 5,000 words?">
        <p>
          The time scales roughly with the count — but drafting time
          grows faster than typing time, because longer pieces need more
          thinking. These are rough figures for a writer who knows the
          topic:
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Words
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Typing only (40 words/min)
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  First draft (rough)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['500', 'About 13 minutes', '30–60 minutes'],
                ['2,000', 'About 50 minutes', '2–4 hours'],
                ['5,000', 'About 2 hours', '5–10 hours'],
              ].map(([words, typing, draft]) => (
                <tr key={words}>
                  <td className="px-4 py-3 font-semibold text-ink">{words}</td>
                  <td className="px-4 py-3">{typing}</td>
                  <td className="px-4 py-3">{draft}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The first-draft figures scale from the table above: a 1,000-word
          blog post takes 1–2 hours to draft, so 2,000 words takes roughly
          twice that. Research-heavy writing breaks the scale — a 5,000-word
          piece that needs sources can take days, whatever the typing speed.
          Use the calculator above for the typing time of any count, then
          add the thinking time on top.
        </p>
      </GuideSection>

      <GuideSection id="session-heading" heading="Planning a writing session by word count">
        <p>
          A session works better with a word target than with a time
          target. Pick a number before you start — 500 words for a short
          session, 1,000 for a long one — and stop when you hit it. The
          calculator above tells you how long the typing will take at
          your pace, so a 1,000-word session at a steady 25 words per
          minute is about 40 minutes of typing, plus the thinking around
          it.
        </p>
        <p>
          Two habits make the target easier to hit. First, outline for
          five minutes before you start: a note on what each paragraph
          should say removes most of the mid-draft stopping. Second,
          draft without editing — write the whole target, then revise.
          When the session is done, paste the draft into the{' '}
          <a
            href={hrefFor('home', 'guide-write-1000-words')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            free word counter
          </a>{' '}
          to see whether you hit the count.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-write-1000-words']}
        heading="Frequently asked questions about writing 1,000 words"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Writing something longer? See{' '}
        <a
          href={hrefFor('guide-novel-word-count', 'guide-write-1000-words')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          how many words are in a novel
        </a>{' '}
        or work out how long it will run with the{' '}
        <a
          href={hrefFor('guide-words-per-page', 'guide-write-1000-words')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          words-per-page guide
        </a>
        .
      </p>

      <RelatedLinks current="guide-write-1000-words" />
    </>
  );
}
