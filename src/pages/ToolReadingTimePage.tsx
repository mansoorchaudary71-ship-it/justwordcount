import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import ReadingTimeTool from '../components/ReadingTimeTool';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function ToolReadingTimePage() {
  const meta = PAGES['tool-reading-time'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="clock" />

      <div className="mt-6">
        <ReadingTimeTool />
      </div>

      <Reveal className="mt-12">
        <section aria-labelledby="how-to-use">
          <h2
            id="how-to-use"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            How to use the reading-time calculator
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <ol className="list-decimal space-y-2 pl-5">
              {HOWTO_STEPS['tool-reading-time']!.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
            <p>
              The result is an estimate: it divides your word count by
              your reading speed, and nothing else. Hard text takes
              longer than easy text at the same speed, so treat the time
              as a planning figure, not a promise.
            </p>
          </div>
        </section>
      </Reveal>

      <GuideSection id="how-worked-heading" heading="How reading time is worked out">
        <p>
          Reading time is your word count divided by your reading speed
          in words per minute. At the average speed of 238 words per
          minute, 1,000 words takes about 4 minutes 12 seconds, 5,000
          words takes about 21 minutes, and 50,000 words — a short novel
          — takes about 3 hours 30 minutes. The maths is simple; the
          only judgement in it is the speed.
        </p>
        <p>
          That is why the calculator asks for a speed instead of giving
          one number. A student reading a textbook reads slower than
          someone skimming a blog post, and the same person reads a
          novel faster than a contract. Pick the speed that matches the
          reader and the text, and the time follows. The{' '}
          <a
            href={hrefFor('home', 'tool-reading-time')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            word counter
          </a>{' '}
          shows the same reading time for any text you paste, at the
          average speed.
        </p>
      </GuideSection>

      <GuideSection id="speeds-heading" heading="Reading speeds: slow, average and fast">
        <p>
          The average adult reads about 238 words per minute — the
          figure this site uses everywhere for reading time. Slow
          readers run about 150 words per minute, and fast readers about
          300. Those are typical figures, not measurements of you: your
          own speed changes with the text, your tiredness and whether
          you are reading to enjoy or reading to learn.
        </p>
        <p>
          A rough way to find your own speed is to time yourself on a
          page you have already read: count its words, divide by the
          minutes it took, and use that number as your custom speed.
          Most people land between 200 and 250 words per minute on
          ordinary prose, slower on anything technical, and faster on
          light fiction. If you are planning a reading list, the average
          is the honest choice — the fast preset is for skimming, not
          for reading properly.
        </p>
      </GuideSection>

      <GuideSection id="reading-vs-speaking-heading" heading="Reading time vs speaking time">
        <p>
          Speaking is slower than reading. The average speaking speed is
          about 150 words per minute, so speaking 1,000 words takes
          about 6 minutes 40 seconds while reading them takes about 4
          minutes 12 seconds. That gap matters whenever words are meant
          to be heard: a speech, a presentation, a video script or an
          audiobook chapter.
        </p>
        <p>
          The calculator shows both numbers for the same words, so you
          can plan either one. A 10-minute talk needs about 1,500 words
          at speaking speed; the same 1,500 words take about 6 minutes
          20 seconds to read silently. If you are writing something to
          be spoken, work from the speaking time — a script that reads
          in 5 minutes will take over 8 to say out loud.
        </p>
      </GuideSection>

      <GuideSection id="why-varies-heading" heading="Why reading time varies">
        <p>
          Three things move reading time more than speed does: the
          difficulty of the text, how well you know the topic, and
          whether you are reading or studying. Dense academic writing
          can take twice as long as a novel at the same word count,
          because every sentence needs thinking about. Unfamiliar
          vocabulary slows everyone down, and so does reading on a small
          screen in poor light.
        </p>
        <p>
          Purpose matters too. Reading to enjoy is fast; reading to
          remember is slow, because it means stopping, re-reading and
          taking notes. If you are planning study time, add at least
          half as much again on top of the reading time for notes and
          review — and if you are planning how long a piece of writing
          takes to produce, the{' '}
          <a
            href={hrefFor('guide-write-1000-words', 'tool-reading-time')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            writing-time guide
          </a>{' '}
          breaks that down by task, while the{' '}
          <a
            href={hrefFor('guide-novel-word-count', 'tool-reading-time')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            novel word-count guide
          </a>{' '}
          gives typical lengths for longer books.
        </p>
      </GuideSection>

      
      <GuideSection id="worked-numbers-heading" heading="Work the numbers before you commit">
        <p>
          The arithmetic stays simple enough to check in your head: divide
          your words by your speed. At the average 238 words per minute,
          238 words take one minute and 476 words take two. A 1,000-word
          article takes about 4 minutes 12 seconds to read silently and
          about 6 minutes 40 seconds to speak at 150 words per minute. A
          10,000-word report takes about 42 minutes to read and about
          1 hour 7 minutes to present aloud — a gap that decides whether
          you send the report ahead or walk through it live. A 750-word
          speech script runs about five minutes at speaking pace, which is
          why five-minute slots and 750-word scripts travel together.
        </p>
        <p>
          Plan with the slower number whenever other people set the clock.
          A slot that must end on time needs your speaking time plus
          pauses, slide changes and questions, none of which a word count
          sees. A reading list that must finish before a class needs the
          silent figure plus note-taking. Give yourself the margin in
          advance and the estimate serves you; treat it as a promise and
          the first interruption breaks it.
        </p>
      </GuideSection>

      <GuideSection id="speed-source-heading" heading="Know where 238 and 150 come from">
        <p>
          The 238 figure comes from research, not habit. Marc Brysbaert
          pooled 190 studies of adult silent reading in English and found
          an average of 238 words per minute for non-fiction and 260 for
          fiction, with most adults between 175 and 300. Reading aloud in
          the same review averaged 183 words per minute. Those readers
          read for understanding, so dense technical text, a second
          language or careful study will pull your own rate below the
          average — pick the slow preset or type your measured speed when
          that describes your text.
        </p>
        <p>
          Speaking uses 150 words per minute as a planning figure.
          Toastmasters guidance treats 150 as the typical number of words
          spoken in a minute and puts a clear presentation pace in the
          120 to 160 range, so this calculator sits at the brisk end of
          comfortable. Rehearse once with a timer, divide your words by
          your minutes, and enter that speed as a custom rate for every
          later draft. Count the script first in the{' '}
          <a href={hrefFor('home', 'tool-reading-time')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>
          , then bring the number here, or paste the text and let this
          page count it. Shorter sentences are easier to deliver without
          running out of breath, so run a long script through the{' '}
          <a href={hrefFor('tool-sentence-counter', 'tool-reading-time')} className="font-medium text-royal hover:text-navy hover:underline">
            sentence counter
          </a>{' '}
          before you rehearse it.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['tool-reading-time']}
        heading="Frequently asked questions about the reading-time calculator"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Want the full picture? The{' '}
        <a
          href={hrefFor('home', 'tool-reading-time')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          word counter
        </a>{' '}
        shows reading and speaking time for any text you paste, and the{' '}
        <a
          href={hrefFor('guide-words-per-page', 'tool-reading-time')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          words-per-page guide
        </a>{' '}
        turns word counts into pages.
      </p>

      <Sources
        verified={true}
        items={[
          { label: "Brysbaert (2019), reading rate meta-analysis — 238 wpm non-fiction, 260 fiction, 183 aloud", href: "https://www.sciencedirect.com/science/article/abs/pii/S0749596X19300786" },
          { label: "Toastmasters — 150 typical words spoken per minute", href: "https://www.toastmasters.org/magazine/magazine-issues/2023/june/time-to-toast" },
        ]}
      />

    </>
  );
}
