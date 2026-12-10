import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import RelatedLinks from '../components/RelatedLinks';
import Reveal from '../components/Reveal';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

export default function GuideResumePage() {
  const meta = PAGES['guide-resume-word-count'];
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
          limitsHeading="Character limits for resumes and cover letters"
          densityHeading="Keyword density in your resume"
        />
      </div>

      <Reveal className="mt-12">
        <section aria-labelledby="how-to-use">
          <h2
            id="how-to-use"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            How to check your resume&apos;s word count
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <ol className="list-decimal space-y-2 pl-5">
              {HOWTO_STEPS['guide-resume-word-count']!.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}:</strong> {step.text}
                </li>
              ))}
            </ol>
            <p>
              The counter above counts the whole resume — bullets,
              headings and all. That is fine for checking length,
              because the page is what matters, not a strict number.
            </p>
          </div>
        </section>
      </Reveal>

      <GuideSection id="one-page-heading" heading="How many words is a one-page resume?">
        <p>
          Most one-page resumes run 400–600 words. That is the range
          most hiring guides publish, and it follows from the page
          itself: a single page with normal margins and a readable font
          holds about that much text once headings, spacing and bullet
          points are taken out. A resume much shorter than 400 words
          can look thin; one much longer than 600 usually means the
          font is too small or the margins are too tight.
        </p>
        <p>
          The count is a check, not a target. No employer counts your
          words — they skim the page in seconds and decide whether to
          read on. If your resume is 500 words and fits one page with
          room to breathe, it is the right length. If it is 500 words
          and spills onto a second page, the fix is layout, not
          cutting: widen the margins back, or drop a line of spacing.
        </p>
      </GuideSection>

      <GuideSection id="cover-letter-heading" heading="How many words in a cover letter?">
        <p>
          Usually 250–400 words — about half a page to a full page, in
          three or four paragraphs. Shorter than 200 words can look
          thin, as if there was nothing to say; longer than 400 starts
          to repeat the resume, and a hiring manager will stop reading.
          One page is the hard limit for a cover letter — never more.
        </p>
        <p>
          The shape matters more than the exact number. Open with the
          role and one line on why you fit it, use the middle
          paragraphs for two or three concrete examples, and close with
          the next step. A cover letter that does that in 300 words
          beats one that wanders to 450. Paste the letter into the
          counter above — without the address block, which is not part
          of the cover letter word count — and compare with the range.
        </p>
      </GuideSection>

      <GuideSection id="one-page-rule-heading" heading="The one-page rule — and when two pages are fine">
        <p>
          One page is the standard for most job seekers, and hiring
          managers expect it. It forces the hard choices — the roles
          that matter, the results that prove them — and it respects
          the reader&apos;s time. For a first job, a career change or
          anything under roughly ten years of experience, one page is
          still the expectation.
        </p>
        <p>
          Two pages is fine once you have the experience to fill it:
          roughly ten years, a senior role, or a long list of relevant
          work. Academics and researchers are the other exception —
          their CVs run longer by convention. But two pages of padding
          hurt more than one tight page helps: if the second page is
          mostly old jobs and hobbies, cut it. When in doubt, one tight
          page beats two loose ones.
        </p>
      </GuideSection>

      <GuideSection id="cut-heading" heading="What to cut when your resume runs long">
        <p>
          Start with filler, not achievements. Cut repeated points
          first — the same skill claimed in three bullets is one claim
          said three times. Then cut old jobs: anything more than ten
          years back can usually shrink to one line, or go entirely.
          Hobbies and “references available on request” are the next to
          go; the first wastes space and the second is assumed.
        </p>
        <p>
          Then tighten what is left. Replace wordy phrases with plain
          ones — “responsible for the management of” is just “managed”
          — and let numbers do the work: “cut costs 20%” says more in
          four words than a sentence of adjectives. Check your resume
          word count again after each pass with the{' '}
          <a
            href={hrefFor('home', 'guide-resume-word-count')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            word counter
          </a>
          , and compare the page length with the{' '}
          <a
            href={hrefFor('guide-words-per-page', 'guide-resume-word-count')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            words-per-page guide
          </a>
          . The same cutting habit helps an essay too — the{' '}
          <a
            href={hrefFor('guide-essay-word-count', 'guide-resume-word-count')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            essay word-count guide
          </a>{' '}
          covers it in the same way.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-resume-word-count']}
        heading="Frequently asked questions about resume word counts"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Checking something else? The{' '}
        <a
          href={hrefFor('home', 'guide-resume-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          word counter
        </a>{' '}
        counts words and characters for any text, and the{' '}
        <a
          href={hrefFor('guide-essay-word-count', 'guide-resume-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          essay word-count guide
        </a>{' '}
        explains what counts as a word.
      </p>

      <RelatedLinks current="guide-resume-word-count" />
    </>
  );
}
