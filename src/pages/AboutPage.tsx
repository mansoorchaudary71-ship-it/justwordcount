import { PAGES } from '../data/pages';
import { hrefFor } from '../components/Header';
import FounderCard from '../components/FounderCard';

export default function AboutPage() {
  const meta = PAGES.about;
  return (
    <>
      <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
        {meta.intro}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">
        Last updated: 15 December 2026.
      </p>

      <section aria-labelledby="what-heading" className="mt-10">
        <h2 id="what-heading" className="text-2xl font-bold tracking-tight">
          Our mission &amp; what we offer
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          JustWordCount is a set of free writing tools that run in your
          browser: a word counter, character counter, sentence counter,
          paragraph counter, case converter, words-to-pages converter,
          reading-time calculator and word-frequency counter. Guides cover
          essay, resume, novel and page-length questions. Paste or type
          text and the counts update as you type.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          There is no account and your text is not uploaded. Once a page
          has loaded, counting keeps working if your connection drops;
          reloading or opening another page needs a connection again,
          because the site has no offline cache.
        </p>
      </section>

      <section aria-labelledby="who-heading" className="mt-10">
        <h2 id="who-heading" className="text-2xl font-bold tracking-tight">
          Who it is for
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] border border-line bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold">Students</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Check an essay against its word count before you submit — and
              read the{' '}
              <a
                href={hrefFor('guide-essay-word-count', 'about')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                essay word-count guide
              </a>{' '}
              for typical lengths and the IELTS minimums.
            </p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold">
              Writers &amp; bloggers
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Keep articles on length, estimate reading time for readers, and
              fix the case of a pasted heading in one click.
            </p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold">
              Social media &amp; SEO
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Fit posts, bios and captions inside each platform&apos;s limits
              — see the{' '}
              <a
                href={hrefFor('guide-character-limits', 'about')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                character limits guide
              </a>{' '}
              — and keep meta titles and descriptions at display length.
            </p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold">
              Anyone with text
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Resumes, cover letters, captions, emails, scripts — if it has
              words, this counter counts them, free and without a sign-up.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mt-10">
        <h2 id="how-heading" className="text-2xl font-bold tracking-tight">
          How it works — and what it does not do
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          Every count is calculated by code already in your browser. The
          site runs no advertising, and Google Analytics loads only if
          you accept the consent banner — decline, and it never loads.
          Your counted text is not sent to analytics either way. You can
          open a .txt or .docx file in the
          word counter: the file is read in your browser and is not sent
          to a server. The word counter auto-saves your text and word goal
          in your own browser storage so a reload can restore them; Clear
          deletes the saved text and Clear goal deletes the saved goal.
          Other tools do not save your text.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          The counting rules are written on the site: a word is a run of
          characters with no whitespace in it, hyphenated words count as
          one, and numbers count as words. Abbreviations such as “Mr.”
          count as sentence ends. The site states these limits plainly so
          you can judge whether a count fits your purpose.
        </p>
      </section>
      <section aria-labelledby="standards-heading" className="mt-10">
        <h2 id="standards-heading" className="text-2xl font-bold tracking-tight">
          Verification standards
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          Guide figures — essay lengths, character limits, words per page —
          are checked against primary or clearly labelled reported sources,
          and the guides say which is which. Counting rules are stated on
          the site itself, limits are named plainly, and corrections are
          welcome: if a count or a figure looks wrong, tell us and we will
          check it.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          Start with the{' '}
          <a href={hrefFor('home', 'about')} className="font-medium text-royal hover:text-navy hover:underline">word counter</a>,{' '}
          <a href={hrefFor('character-counter', 'about')} className="font-medium text-royal hover:text-navy hover:underline">character counter</a>,{' '}
          <a href={hrefFor('tool-words-to-pages', 'about')} className="font-medium text-royal hover:text-navy hover:underline">words-to-pages converter</a>{' '}
          or the{' '}
          <a href={hrefFor('guide-character-limits', 'about')} className="font-medium text-royal hover:text-navy hover:underline">character limits guide</a>.
        </p>
      </section>

      <section aria-labelledby="founder-heading" className="mt-10">
        <h2 id="founder-heading" className="text-2xl font-bold tracking-tight">
          Founder &amp; editorial transparency
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          JustWordCount is an independent website, built and operated by
          its founder. It is not affiliated with any university, exam board
          or platform whose limits the guides describe.
        </p>
        <FounderCard />
      </section>
    </>
  );
}
