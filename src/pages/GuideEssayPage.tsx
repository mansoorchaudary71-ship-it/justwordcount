import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

function GuideSection({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 id={id} className="text-2xl font-bold tracking-tight">
        {heading}
      </h2>
      <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
        {children}
      </div>
    </section>
  );
}

export default function GuideEssayPage() {
  const meta = PAGES['guide-essay-word-count'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="doc" />

      <div className="mt-6">
        <WordCounterTool
          limitsHeading="Character limits for essays and social posts"
          densityHeading="Keyword density in your essay"
        />
      </div>

      <GuideSection id="direct-answer-heading" heading="Answer first: what you must hit">
        <p>
          You must hit the number your brief sets, counted the way your
          brief counts it. Paste your full draft into the counter at the
          top of this page, compare the total with the target, and trim or
          expand before you polish sentences. For IELTS, the official
          floor is at least 150 words for Writing Task 1 and at least 250
          words for Writing Task 2, inside 60 minutes for both tasks.
          Write under either floor and the examiner penalises the answer,
          however good the English reads.
        </p>
        <p>
          Everything else on this page helps you land near a target
          without guessing. Typical ranges tell you what a brief probably
          expects when it names a type of essay instead of a number. The
          counting rules tell you which parts of your document add words.
          The cutting and expanding steps tell you what to change first
          when the total misses. Keep the{' '}
          <a href={hrefFor('home', 'guide-essay-word-count')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          open while you edit, set its goal to your target, and watch the
          gap close as you work.
        </p>
      </GuideSection>

      <GuideSection id="typical-heading" heading="Typical essay word counts">
        <p>
          Always check your assignment brief first — it wins over any guide.
          But when a brief only says “short essay” or “long essay”, these are
          the ranges most schools and universities use:
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Type
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Typical words
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="px-4 py-3">Short essay / response</td>
                <td className="px-4 py-3 font-semibold text-ink">500–1,000</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Standard essay</td>
                <td className="px-4 py-3 font-semibold text-ink">1,000–2,500</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Long essay / term paper</td>
                <td className="px-4 py-3 font-semibold text-ink">2,500–5,000</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Dissertation chapter</td>
                <td className="px-4 py-3 font-semibold text-ink">5,000+</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Many markers allow about 10% over or under the stated count. A
          2,000-word essay at 2,150 words is usually fine; at 3,000 words it
          usually is not.
        </p>
      </GuideSection>

      <GuideSection id="ielts-heading" heading="IELTS minimums">
        <p>
          IELTS Writing has hard minimums: Task 1 (a letter, chart or
          diagram description) needs at least <strong>150 words</strong>,
          and Task 2 (the essay) needs at least{' '}
          <strong>250 words</strong>. Writing fewer can lower your band
          score. There is no upper limit, but going far past the minimum
          wastes time and invites mistakes — a Task 2 essay of about 270–300
          words is a sensible target. See the official minimums on the{' '}
          <a
            href="https://takeielts.britishcouncil.org/what-is-ielts/how-it-works/test-format/writing"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            British Council&apos;s IELTS Writing test format page
          </a>
          .
        </p>
      </GuideSection>

      <GuideSection id="counts-heading" heading="What counts as a word in an essay?">
        <p>
          Conventions differ, and your marker&apos;s convention wins. The
          common ones:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Hyphenated words</strong> usually count as one word
            (“well-known” is 1 word). This counter does that.
          </li>
          <li>
            <strong>Numbers</strong> usually count as words. This counter
            does that too.
          </li>
          <li>
            <strong>Headings, titles and the reference list</strong> are
            often excluded — but some institutions count everything. If your
            brief is silent, ask before you submit.
          </li>
          <li>
            <strong>Quotations</strong> almost always count, including long
            block quotes.
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="trim-heading" heading="Hitting your target">
        <p>
          Too long? Cut filler first: repeated points, long introductions,
          and wordy phrases (“due to the fact that” becomes “because”).
          Cutting 10% is usually painless; cutting 30% means rethinking the
          argument, not just deleting sentences.
        </p>
        <p>
          Too short? Do not pad with filler — markers notice. Add an
          example, a counter-argument, or a paragraph that answers an
          objection. Then paste the essay into the counter above and check
          again. Watch for repetition too — the{' '}
          <a
            href={hrefFor('tool-word-frequency', 'guide-essay-word-count')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            word frequency counter
          </a>{' '}
          shows which words you lean on.
        </p>
      </GuideSection>

      <GuideSection id="assignments-heading" heading="Common assignments and their word counts">
        <p>
          Beyond the generic “short” and “long” essay, some assignments
          come with their own well-known counts. The Common Application
          personal essay — the main college application essay in the US —
          is 250–650 words. Many scholarship essays ask for 500–1,000
          words, though the prompt always wins: some ask for 250, some for
          1,500. A school short response is usually 500–1,000 words, and
          a university term paper usually 2,500–5,000.
        </p>
        <p>
          The pattern is the same everywhere: the count tells you how much
          room the marker is giving the argument, not how good it is. A
          250-word limit means one idea, well made; a 5,000-word limit
          means room for evidence, counter-arguments and a real
          conclusion. If your essay is measured in pages instead of
          words, the{' '}
          <a
            href={hrefFor('guide-words-per-page', 'guide-essay-word-count')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            words-per-page guide
          </a>{' '}
          converts it — about 250 words per double-spaced page.
        </p>
      </GuideSection>

      <GuideSection id="check-heading" heading="How to check your essay's word count">
        <ol className="list-decimal space-y-2 pl-5">
          {HOWTO_STEPS['guide-essay-word-count']!.map((step) => (
            <li key={step.name}>
              <strong>{step.name}:</strong> {step.text}
            </li>
          ))}
        </ol>
        <p>
          The counter at the top of this page does the counting — paste
          the essay in and the number appears at once, with characters,
          sentences and paragraphs alongside.
        </p>
      </GuideSection>

      

      <GuideSection id="tolerance-heading" heading="Check the tolerance before you panic">
        <p>
          Many institutions allow a margin around a target, and many do
          not. A brief that says 2,000 words might accept a tenth either
          way, might stop marking at the limit, or might deduct for every
          block over it — you cannot infer the rule from the number alone,
          so read the brief or ask. The same caution covers what counts:
          headings, captions, footnotes, quotations and reference lists
          count at some institutions and sit outside the total at others.
          When the brief stays silent, count everything you submit and
          stay inside the target on that stricter basis.
        </p>
        <p>
          Hyphenated compounds and numbers rarely decide the outcome. This
          counter treats a hyphenated compound as one word and a number as
          one word, which matches common marking practice, but a draft
          sitting within a few words of a hard ceiling deserves a margin
          rather than an argument. Aim a little inside the limit, keep
          your strongest material, and spend the saved worry on the
          argument itself. Convert the target to pages with the{' '}
          <a href={hrefFor('tool-words-to-pages', 'guide-essay-word-count')} className="font-medium text-royal hover:text-navy hover:underline">
            words-to-pages converter
          </a>{' '}
          when you plan sections, and check repeated terms in the{' '}
          <a href={hrefFor('tool-word-frequency', 'guide-essay-word-count')} className="font-medium text-royal hover:text-navy hover:underline">
            word frequency counter
          </a>{' '}
          before you submit.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-essay-word-count']}
        heading="Frequently asked questions about essay word counts"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Need the counts themselves? Use the{' '}
        <a
          href={hrefFor('home', 'guide-essay-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          free word counter
        </a>{' '}
        or check your text against the{' '}
        <a
          href={hrefFor('guide-character-limits', 'guide-essay-word-count')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          character limits for X, LinkedIn, Instagram &amp; more
        </a>
        .
      </p>

      <Sources
        updated="14 December 2026"
        items={[
          { label: "British Council IELTS Writing format — 60 minutes, Task 1 at least 150 words, Task 2 at least 250 words", href: "https://takeielts.britishcouncil.org/what-is-ielts/how-it-works/test-format/writing" },
          { label: "Typical essay ranges are planning guides; your assignment brief sets the target and the counting rules" },
        ]}
      />

    </>
  );
}
