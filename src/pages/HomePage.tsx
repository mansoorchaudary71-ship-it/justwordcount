import { PAGES } from '../data/pages';
import WordCounterTool from '../components/WordCounterTool';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function HomePage() {
  const meta = PAGES.home;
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
          limitsHeading="Character limits for your text"
          densityHeading="Keyword density in your text"
        />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-body">
        Checking a post or bio? See the full{' '}
        <a
          href={hrefFor('guide-character-limits', 'home')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          character limits guide for X, LinkedIn, Instagram &amp; more
        </a>
        .
      </p>

      <Reveal className="mt-12">
      <section aria-labelledby="how-heading">
        <h2
          id="how-heading"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          How the counts work
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Words</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              A word is a run of characters separated by spaces. Hyphenated
              words count as one word, and numbers count as words. Extra
              spaces and blank lines never inflate the count.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Characters</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Characters are counted with spaces (every character, including
              spaces and line breaks) and without spaces. Use the character
              count to check social-media and meta limits.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Reading time</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Reading time is your word count divided by 238 words per
              minute, the average adult reading speed. Speaking time uses 150
              words per minute. Work out the time for any text with the{' '}
              <a
                href={hrefFor('tool-reading-time', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                reading-time calculator
              </a>
              .
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Privacy</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Everything is calculated in your browser. Your text is never
              uploaded, stored or shared with anyone — you can even use this
              page offline once it has loaded.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="what-heading">
          <h2
            id="what-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            What is a word counter?
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              A word counter reads your text and tells you how long it is —
              in words, characters, sentences and paragraphs — the moment you
              type or paste it. There is nothing to install and nothing to
              count by hand: the numbers update with every keystroke, so you
              can watch a draft grow or shrink towards its target.
            </p>
            <p>
              It is the tool you reach for whenever length matters. Students
              check essays against the assignment limit. Writers check
              articles and blog posts before publishing. Anyone posting
              online checks a caption or bio against the platform&apos;s
              limit. Alongside the word count, this counter also shows your
              character count, reading time and speaking time, so one paste
              answers every version of the question &ldquo;how long is
              this?&rdquo; If the limit you are checking is in characters
              rather than words — an X bio, for example — the{' '}
              <a
                href={hrefFor('character-counter', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                character counter
              </a>{' '}
              gives you that number directly.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="why-heading">
          <h2
            id="why-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            Why your word count matters
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              Length is rarely just a number. An essay that is far under its
              limit usually has a thin argument; one far over it usually
              repeats itself, and some markers stop reading or deduct marks.
              A blog post that runs long without a reason loses readers
              part-way through; one that is too short may not cover the topic
              at all.
            </p>
            <p>
              Social platforms are stricter still: a post over the character
              limit will not publish at all, and a bio over its limit gets
              cut off mid-sentence. Search results do the same to long titles
              and descriptions — Google shows roughly the first 60 characters
              of a title and 160 of a description, and cuts the rest. Knowing
              your count before you publish means you trim on your own terms
              instead of discovering the cut after the fact. The{' '}
              <a
                href={hrefFor('guide-character-limits', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                character limits guide for X, LinkedIn, Instagram &amp; more
              </a>{' '}
              lists every limit in one place.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="how-count-heading">
          <h2
            id="how-count-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            How to count words for essays, blog posts and social posts
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              Counting is the easy part — paste your text into the box above
              and the count appears instantly. The skill is knowing what to
              aim for and what to do with the number.
            </p>
            <p>
              For an essay, check the assignment brief first: it sets the
              target and the rules. Then count, and compare. If you are over,
              cut filler before you cut ideas — repeated points, long
              introductions and wordy phrases. If you are under, add
              substance: an example, a counter-argument, a paragraph that
              answers an objection. Our{' '}
              <a
                href={hrefFor('guide-essay-word-count', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                essay word-count guide
              </a>{' '}
              walks through the typical ranges and the rules for what counts.
            </p>
            <p>
              For a blog post, let the topic set the length: a short update
              can be a few hundred words, while a guide that teaches
              something properly will run longer. What matters is that every
              paragraph earns its place. For a social post, check the
              platform limit before you write, not after — a post trimmed to
              fit reads better than one chopped at the end. Once the length
              is right, tidy up the capitalisation with the{' '}
              <a
                href={hrefFor('case-converter', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                case converter
              </a>
              .
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="counts-as-heading">
          <h2
            id="counts-as-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            What counts as a word?
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              Most counters — including this one — follow the same simple
              rules. A word is a run of characters separated by spaces. A
              hyphenated word counts as one word (&ldquo;well-known&rdquo;
              is 1 word), numbers count as words, and extra spaces, tabs and
              blank lines never inflate the count.
            </p>
            <p>
              Two things still catch people out. First, headings, titles and
              reference lists are often excluded from an essay count, but some
              institutions count everything — your assignment brief wins over
              any tool. Second, quotations almost always count, including long
              block quotes, so paste the full text, not just the parts you
              wrote. The{' '}
              <a
                href={hrefFor('guide-essay-word-count', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                essay guide
              </a>{' '}
              covers both in more detail.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="targets-heading">
          <h2
            id="targets-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            Common word-count targets
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              There is no single right length for a piece of writing — it
              depends on the task. These are the targets people check most
              often on this site:
            </p>
            <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-peri-soft/60">
                    <th
                      scope="col"
                      className="px-4 py-3 font-display font-bold text-ink"
                    >
                      What you are writing
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 font-display font-bold text-ink"
                    >
                      Target
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  <tr>
                    <td className="px-4 py-3">Short essay / response</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      500–1,000 words
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Standard essay</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      1,000–2,500 words
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Long essay / term paper</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      2,500–5,000 words
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">IELTS Writing Task 1</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      At least 150 words
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">IELTS Writing Task 2</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      At least 250 words
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">X (Twitter) post</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      280 characters
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">LinkedIn post</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      3,000 characters
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Instagram bio / caption</td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      150 / 2,200 characters
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">
                      Meta title / description
                    </td>
                    <td className="px-4 py-3 font-semibold text-ink">
                      About 60 / 160 characters (displayed)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The IELTS minimums come from the{' '}
              <a
                href="https://takeielts.britishcouncil.org/what-is-ielts/how-it-works/test-format/writing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                British Council&apos;s IELTS Writing test format page
              </a>
              . For the full list of platform limits, see the{' '}
              <a
                href={hrefFor('guide-character-limits', 'home')}
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                character limits guide
              </a>
              .
            </p>
          </div>
        </section>
      </Reveal>

      <Faq heading="Frequently asked questions about the word counter" />

      <RelatedLinks current="home" />
    </>
  );
}
