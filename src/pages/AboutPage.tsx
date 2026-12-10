import { PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import { hrefFor } from '../components/Header';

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

      <section aria-labelledby="what-heading" className="mt-10">
        <h2 id="what-heading" className="text-2xl font-bold tracking-tight">
          What it is
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          JustWordCount is a set of free writing tools that run entirely in
          your browser. Paste or type text and the counts update instantly —
          words, characters with and without spaces, sentences, paragraphs,
          reading time and speaking time. A case converter sits on the same
          page, and live limit bars show how your text fits the character
          limits of X, LinkedIn, Instagram and Google meta tags.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          There is no account, no upload and no waiting. The page works the
          same way on a phone, a tablet or a desktop, and once it has loaded
          it keeps working even if your connection drops.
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
          Every count is calculated by code already in your browser. Your
          text is never uploaded or shared — there is no server receiving
          it and no account to leak it from. You can also upload a .txt or
          .docx file: it is read in your browser, never sent anywhere, and
          the counter saves a copy of your text only in your own browser,
          so a reload never loses a draft.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-body">
          The counting rules are written on the site: a word is a run of
          characters separated by spaces, hyphenated words count as one, and
          numbers count as words. Abbreviations such as “Mr.” count as
          sentence ends — the common behaviour of free counters, stated
          plainly rather than hidden.
        </p>
      </section>

      <RelatedLinks current="about" />
    </>
  );
}
