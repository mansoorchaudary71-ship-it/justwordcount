import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import Sources from '../components/Sources';
import WritingTimeTool from '../components/WritingTimeTool';
import { hrefFor } from '../components/Header';

const linkClass =
  'font-medium text-royal hover:text-navy hover:underline';

export default function GuideWrite1000Page() {
  const meta = PAGES['guide-write-1000-words'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="thousand" />

      <div className="mt-6">
        <WritingTimeTool />
      </div>

      <GuideSection id="typing-vs-drafting-heading" heading="Typing speed is not drafting speed">
        <p>
          Researchers from Aalto University and the University of
          Cambridge measured 168,000 volunteers transcribing randomised
          sentences and reported an average typing speed of 52 words per
          minute. Divide 1,000 by 52 and you get about 19 minutes of
          keystrokes. You still need to invent the sentences, choose the
          order and fix weak passages, so your drafting pace falls below
          that transcription figure.
        </p>
        <p>
          Read the study average with care. Volunteers chose an online
          typing test, so the sample favours people who already type
          often. Your own finished pace, measured on real tasks, gives
          you a better planning number than any population average.
        </p>
      </GuideSection>

      <GuideSection id="pace-table-heading" heading="Time for 1,000 words at five drafting paces">
        <p>
          The calculator uses finished words per minute: words that stay
          in the draft after you pause, delete and rephrase. Pick the
          row that matches your task, then add revision time when you
          need a polished final version rather than a first draft.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Pace</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">1,000 words</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Fits which job?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['60 words/min', 'About 17 minutes', 'Typing known text'],
                ['40 words/min', '25 minutes', 'Fast draft, familiar topic'],
                ['25 words/min', '40 minutes', 'Steady first draft'],
                ['15 words/min', 'About 67 minutes', 'Careful draft'],
                ['10 words/min', '100 minutes', 'Research-heavy draft'],
              ].map(([pace, time, job]) => (
                <tr key={pace}>
                  <td className="px-4 py-3 font-semibold text-ink">{pace}</td>
                  <td className="px-4 py-3">{time}</td>
                  <td className="px-4 py-3">{job}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection id="task-heading" heading="Why the task changes your time">
        <p>
          A familiar blog draft lets you move at the steady row because
          you already hold the examples in mind. An essay adds source
          checks and citation decisions, so you slide toward the careful
          row. A cover letter carries fewer words but higher stakes per
          sentence; you may spend longer choosing 300 words than drafting
          1,000 routine words. Use the{' '}
          <a href={hrefFor('guide-essay-word-count', 'guide-write-1000-words')} className={linkClass}>
            essay word-count guide
          </a>{' '}
          for assignment targets and the{' '}
          <a href={hrefFor('guide-resume-word-count', 'guide-write-1000-words')} className={linkClass}>
            resume word-count guide
          </a>{' '}
          for application length, then set your pace honestly.
        </p>
        <p>
          Revision sits outside every row. Budget a separate pass for
          structure, facts and sentences, because a fast draft that needs
          a full rewrite saves you nothing. Count the result in the{' '}
          <a href={hrefFor('home', 'guide-write-1000-words')} className={linkClass}>
            word counter
          </a>{' '}
          and set its goal to 1,000 when you want progress shown while
          you paste sections in.
        </p>
      </GuideSection>

      <GuideSection id="measure-pace-heading" heading="Measure your finished pace">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Choose one task and note your start time.</li>
          <li>Draft without polishing earlier paragraphs.</li>
          <li>Stop the clock and count the words that remain.</li>
          <li>Divide remaining words by minutes worked.</li>
          <li>Repeat on two more tasks and keep the slowest pace for planning unfamiliar work.</li>
        </ol>
        <p>
          Worked example: you keep 750 words after 30 minutes, so your
          finished pace equals 25 words per minute. Your next 1,000-word
          draft needs about 40 minutes at that pace. If research cuts
          you to 300 kept words in 30 minutes, plan the next similar job
          at 10 words per minute and allow 100 minutes.
        </p>
      </GuideSection>

      <GuideSection id="mistakes-heading" heading="Mistakes that make 1,000 words feel endless">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>You edit every sentence twice.</strong> Draft the
            section, mark weak lines, and repair them in one revision
            pass with the whole argument visible.
          </li>
          <li>
            <strong>You research inside sentences.</strong> Park each
            fact check in brackets, finish the paragraph, and verify the
            list together so one search does not break ten thoughts.
          </li>
          <li>
            <strong>You start without paragraph jobs.</strong> Write a
            five-line outline first: claim, evidence, example, objection
            and close. You remove mid-draft decisions that stall typing.
          </li>
          <li>
            <strong>You chase a typing-test score.</strong> Faster keys
            cannot fix a missing argument. Improve the outline and your
            finished pace rises without new keyboard drills.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="session-heading" heading="Plan a session that ends on time">
        <p>
          Split 1,000 words into four 250-word blocks when a long sitting
          drains you. At 25 finished words per minute, each block takes
          about 10 minutes, and a short break between blocks keeps the
          total near 40 working minutes. Stop at a paragraph boundary
          and leave the next paragraph job written down, so you restart
          without rereading the whole draft.
        </p>
        <p>
          Scale the same plan upward with care. A 5,000-word chapter at
          25 words per minute needs 200 working minutes, while the{' '}
          <a href={hrefFor('guide-novel-word-count', 'guide-write-1000-words')} className={linkClass}>
            novel word-count guide
          </a>{' '}
          shows how daily blocks build a book. When you need reading
          time instead of writing time, use the{' '}
          <a href={hrefFor('tool-reading-time', 'guide-write-1000-words')} className={linkClass}>
            reading time calculator
          </a>
          ; readers move far faster than writers draft.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-write-1000-words']}
        heading="Questions about drafting 1,000 words"
      />

      <Sources
        verified
        items={[
          {
            label:
              'University of Cambridge — 52 wpm average typing speed, 136 million keystrokes from 168,000 volunteers transcribing sentences',
            href: 'https://www.cam.ac.uk/research/news/what-makes-a-faster-typist',
          },
          {
            label:
              'Drafting times are arithmetic from the calculator paces (finished words per minute), not measured writing speeds',
          },
        ]}
      />
    </>
  );
}
