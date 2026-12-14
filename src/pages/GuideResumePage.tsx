import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import GuideSection from '../components/GuideSection';
import Reveal from '../components/Reveal';
import Sources from '../components/Sources';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

const linkClass =
  'font-medium text-royal hover:text-navy hover:underline';

export default function GuideResumePage() {
  const meta = PAGES['guide-resume-word-count'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="resume" />

      <div className="mt-6">
        <WordCounterTool
          limitsHeading="Character limits for application answers"
          densityHeading="Repeated words in your application"
        />
      </div>

      <Reveal className="mt-12">
        <section aria-labelledby="how-to-use">
          <h2 id="how-to-use" className="text-2xl font-bold tracking-tight text-ink">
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
              Count the formatted document as well as the pasted text.
              Headings, dates and bullets consume page space, so a total
              inside the range can still spill when margins or spacing
              run large.
            </p>
          </div>
        </section>
      </Reveal>

      <GuideSection id="ranges-heading" heading="Resume and cover-letter ranges at a glance">
        <p>
          CareerOneStop, sponsored by the US Department of Labor, tells
          you to limit a resume to one or two pages and to keep a cover
          letter normally to one page. The word ranges below translate
          those page limits into planning figures; your formatted page
          gives the final verdict.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Document</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Planning range</th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">Page guide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[
                ['One-page resume', '400–600 words', 'One page'],
                ['Two-page resume', '800–1,200 words', 'Two pages'],
                ['Cover letter body', '250–400 words', 'One page'],
              ].map(([doc, range, page]) => (
                <tr key={doc}>
                  <td className="px-4 py-3 font-semibold text-ink">{doc}</td>
                  <td className="px-4 py-3">{range}</td>
                  <td className="px-4 py-3">{page}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Worked example: your resume counts 720 words and spills onto a
          second page with three lines. You cut 140 words of repeated
          duties and land at 580 words, inside the one-page range, with
          room for headings. You keep the stronger results and lose
          nothing an employer needs.
        </p>
      </GuideSection>

      <GuideSection id="one-or-two-heading" heading="Choose one page or two by evidence, not habit">
        <p>
          Choose one page when recent relevant proof fits at a readable
          size. Choose two when a second page holds recent results that
          match the posting, not old duties you keep from loyalty.
          CareerOneStop allows one or two pages, so you defend the choice
          with relevance rather than a years-of-service rule.
        </p>
        <p>
          Test the second page line by line. Delete any bullet that
          repeats a skill already proved on page one, then see whether
          the remaining material still earns its space. A short second
          page with strong recent work beats a cramped single page that
          hides your best evidence in tiny type.
        </p>
      </GuideSection>

      <GuideSection id="cover-letter-heading" heading="Shape a cover letter inside 250–400 words">
        <p>
          Open with the role and your strongest match. Use the middle
          for two concrete examples that your resume lists but cannot
          explain. Close with the next step you want. CareerOneStop
          tells you to customise the letter for each position and avoid
          repeating resume information, so every paragraph should add a
          reason, a result or a connection to the employer.
        </p>
        <p>
          Count the body against 250–400 words, then check the full page
          with addresses and sign-off included. A 390-word body can
          still overflow when spacing runs loose, while a 260-word body
          can look thin when it names no result. Fix the argument first
          and the layout second.
        </p>
      </GuideSection>

      <GuideSection id="mistakes-heading" heading="Application-length mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>You shrink type to save a page.</strong> Tiny type
            and narrow margins signal padding; cut weak bullets and keep
            the document readable instead.
          </li>
          <li>
            <strong>You list duties without results.</strong> Replace
            “responsible for reports” with the report, audience and
            outcome, and you often save words while adding proof.
          </li>
          <li>
            <strong>You copy posting keywords you cannot defend.</strong>
            Match truthful terms from the posting, because an interviewer
            can test any skill you claim.
          </li>
          <li>
            <strong>You repeat the resume in the letter.</strong> Use the
            letter for fit and examples; leave the full chronology to
            the resume.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="cut-expand-heading" heading="Cut a long application or strengthen a short one">
        <p>
          Cut in passes. Remove repeated claims first, then old roles
          that do not support the target job, then filler phrases.
          Recount in the{' '}
          <a href={hrefFor('home', 'guide-resume-word-count')} className={linkClass}>
            word counter
          </a>{' '}
          after each pass and inspect the formatted page before you cut
          evidence you need. The{' '}
          <a href={hrefFor('tool-word-frequency', 'guide-resume-word-count')} className={linkClass}>
            word frequency counter
          </a>{' '}
          exposes crutch words you repeat across bullets.
        </p>
        <p>
          Strengthen a short application with scope and outcomes: team
          size, budget, volume, time saved or error reduced, where you
          can state the figure truthfully. Compare page fit with the{' '}
          <a href={hrefFor('guide-words-per-page', 'guide-resume-word-count')} className={linkClass}>
            words-per-page guide
          </a>
          , and borrow the trimming discipline from the{' '}
          <a href={hrefFor('guide-essay-word-count', 'guide-resume-word-count')} className={linkClass}>
            essay word-count guide
          </a>{' '}
          when a posting sets a strict answer limit. A tight application
          respects the reader and keeps your strongest proof visible.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-resume-word-count']}
        heading="Questions about application length"
      />

      <Sources
        verified
        items={[
          {
            label:
              'CareerOneStop — limit your resume to one or two pages and keep it brief',
            href: 'https://cloudfront.careeronestop.org/JusticeImpacted/FindAJob/PrepareYourResume/your-resume.aspx?frd=true',
          },
          {
            label:
              'CareerOneStop — cover letters normally one page, customised per position, without repeating the resume',
            href: 'https://www.careeronestop.org/Veterans/JobSearch/ResumesAndApplications/cover-letters.aspx',
          },
          {
            label:
              'Word ranges are planning translations of the page guidance; judge the formatted page',
          },
        ]}
      />
    </>
  );
}
