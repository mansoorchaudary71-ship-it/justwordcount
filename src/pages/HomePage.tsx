import { PAGES } from '../data/pages';
import Hero from '../components/Hero';
import WordCounterTool from '../components/WordCounterTool';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function HomePage() {
  const meta = PAGES.home;
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="w" />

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
            <h3 className="font-semibold text-ink">Readability</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Five scores — Flesch Reading Ease plus Flesch–Kincaid, Gunning
              Fog, SMOG and Coleman–Liau grade levels — estimate how hard
              your text is to read. They are estimates: syllables are counted
              with a rule of thumb, so unusual words can shift a score by a
              grade or two.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Auto-save &amp; word goals</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Your text is saved automatically in this browser, so closing
              the tab or reloading the page never loses a draft. Nothing is
              uploaded — the saved copy lives only on your device, and Clear
              deletes it. Set a word goal to track your progress towards a
              target.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Privacy</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              Everything is calculated in your browser. Your text is never
              uploaded or shared with anyone — you can even use this page
              offline once it has loaded. The counter saves a copy only in
              your browser (auto-save), and Clear deletes it.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="readability-explained-heading">
          <h2
            id="readability-explained-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            Readability scores, explained
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              Paste a draft into the counter and it shows five readability
              scores. They all estimate how hard a text is to read, from the
              length of its sentences and words — not from what it means.
              Each one is a published formula: Flesch Reading Ease (Rudolf
              Flesch, 1948), Flesch–Kincaid Grade Level (Kincaid and
              colleagues, 1975), Gunning Fog Index (Robert Gunning, 1952),
              SMOG (G. Harry McLaughlin, 1969) and Coleman–Liau (Meri Coleman
              and T. L. Liau, 1975).
            </p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="card-lift rounded-[20px] border border-line bg-white p-5">
              <h3 className="font-semibold text-ink">
                Flesch–Kincaid Grade Level
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                A grade of 8 means a typical eighth-grader — about 13–14
                years old — can read the text. Plain English for a general
                audience usually aims for grade 8 or below. For example, the
                sentence “The quick brown fox jumps over the lazy dog near the
                river.” scores grade 3.8 — very easy reading.
              </p>
            </div>
            <div className="card-lift rounded-[20px] border border-line bg-white p-5">
              <h3 className="font-semibold text-ink">Gunning Fog Index</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                A Fog index of 12 means a high-school senior can read the
                passage on first reading. Below 8 is very easy, 8–12 is plain
                English, and above 17 is graduate level. The same fox
                sentence scores 4.8.
              </p>
            </div>
            <div className="card-lift rounded-[20px] border border-line bg-white p-5">
              <h3 className="font-semibold text-ink">SMOG Index</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                SMOG estimates the grade needed to fully understand a text —
                not just get the gist — so it usually runs a grade or two
                higher than the others. It is often used for health and safety
                information, where full understanding matters. It was designed
                for texts of 30 sentences or more, so on short texts the
                counter marks it as estimated. The fox sentence scores 3.1.
              </p>
            </div>
            <div className="card-lift rounded-[20px] border border-line bg-white p-5">
              <h3 className="font-semibold text-ink">Coleman–Liau Index</h3>
              <p className="mt-1 text-sm leading-relaxed text-body">
                Coleman–Liau counts letters instead of syllables, so it never
                has to guess how a word is pronounced — handy for text full of
                names, abbreviations or technical terms. The fox sentence
                scores 4.8.
              </p>
            </div>
          </div>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              All four grade scores agree on the fox sentence — very easy.
              When they disagree on your text, that is useful too: a high Fog
              with a low Coleman–Liau usually means long sentences rather
              than long words. And remember the scores are estimates — they
              count length, not meaning, and the syllable counter is a rule of
              thumb, so unusual words can shift a score by a grade or two.
            </p>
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
              character count, reading time, speaking time and readability
              scores, and you can upload a .txt or .docx file or set a word
              goal — so one paste answers every version of the question
              &ldquo;how long is this?&rdquo; If the limit you are checking
              is in characters rather than words — an X bio, for example —
              the{' '}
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

      
      <Reveal className="mt-12">
        <section aria-labelledby="examples-heading">
          <h2 id="examples-heading" className="text-2xl font-bold tracking-tight text-ink">
            See the counting rules on real examples
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              You do not need to take the rules on trust — paste these lines
              into the box and watch what you get. “A well-known,
              state-of-the-art counter counts hyphenated words.” counts as
              7 words and 63 characters with spaces, because each hyphenated
              compound stays one word. “In 2026 the price rose 3.5 percent
              to 1,000 units.” counts as 10 words: the year, the decimal and
              the grouped number each count once, exactly as a marker or an
              editor would treat them.
            </p>
            <p>
              Links behave the same way. A web address and an email address
              each count as one word, however long they run, so a reference
              list full of URLs adds fewer words than its length suggests.
              Emoji are the odd case: a party emoji typed on its own counts
              as one word and two characters, and a thumbs-up with a skin
              tone counts as four characters, because the counter measures
              the underlying text units. If you are trimming a post to fit
              X, check the{' '}
              <a href={hrefFor('character-counter', 'home')} className="font-medium text-royal hover:text-navy hover:underline">
                character count
              </a>{' '}
              rather than the word count, and remember X weights emoji as
              two characters of its own.
            </p>
            <p>
              Scripts without spaces need a different yardstick. A Chinese
              sentence with no spaces counts here as one word, so use the
              character count for Chinese, Japanese and Korean text. Urdu
              written in Urdu script splits on spaces like English — a
              two-sentence Urdu sample of nine words counts as nine words —
              although its sentence-ending mark is not one this counter
              splits on, so the sentence count reads one. Keyword density
              and the readability scores are built for English words, so
              treat those panels as English-only even when the basic counts
              work for your language.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal className="mt-12">
        <section aria-labelledby="pick-heading">
          <h2 id="pick-heading" className="text-2xl font-bold tracking-tight text-ink">
            Pick the count your reader will use
          </h2>
          <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
            <p>
              Start from the limit you face, not from the biggest number on
              the screen. An assignment brief sets a word target, so you
              watch words and set a goal. A platform sets a character
              ceiling, so you watch characters with spaces and keep an eye
              on the limit bars. A speech slot sets minutes, so you watch
              speaking time and rehearse against it. A page limit sets
              space, so you convert with the{' '}
              <a href={hrefFor('tool-words-to-pages', 'home')} className="font-medium text-royal hover:text-navy hover:underline">
                words-to-pages converter
              </a>{' '}
              before you start drafting, not after.
            </p>
            <p>
              Then use the shape counts to edit. A high average sentence
              length points you at the{' '}
              <a href={hrefFor('tool-sentence-counter', 'home')} className="font-medium text-royal hover:text-navy hover:underline">
                sentence counter
              </a>{' '}
              breakdown, where your longest sentences stand out. A wall of
              text points you at the{' '}
              <a href={hrefFor('tool-paragraph-counter', 'home')} className="font-medium text-royal hover:text-navy hover:underline">
                paragraph counter
              </a>
              . A word you lean on too often surfaces in the{' '}
              <a href={hrefFor('tool-word-frequency', 'home')} className="font-medium text-royal hover:text-navy hover:underline">
                word frequency counter
              </a>
              , ranked with its share of your text. Each tool answers one
              question well; this page keeps the headline numbers together
              so you can see which question to ask next.
            </p>
            <p>
              Your draft stays on your device while you do all of this. You
              can type, paste, or open a .txt or .docx file up to 5 MB; the
              file is read in your browser and never sent anywhere, and a
              .docx contributes its main text only — headers, footers and
              footnotes stay out, so add those words back if your brief
              counts them. Clear wipes the auto-saved copy when you finish.
            </p>
          </div>
        </section>
      </Reveal>

      <Faq heading="Frequently asked questions about the word counter" />

      <Sources
        verified={true}
        items={[
          { label: "Brysbaert (2019), reading rate meta-analysis — 238 wpm non-fiction, 260 fiction, 183 aloud", href: "https://www.sciencedirect.com/science/article/abs/pii/S0749596X19300786" },
          { label: "Toastmasters — 150 typical words spoken per minute", href: "https://www.toastmasters.org/magazine/magazine-issues/2023/june/time-to-toast" },
          { label: "Readability formulas (Flesch, Flesch–Kincaid) — PMC formula table", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5110326/table/T2/" },
          { label: "British Council IELTS Writing format — Task 1 at least 150 words, Task 2 at least 250", href: "https://takeielts.britishcouncil.org/what-is-ielts/how-it-works/test-format/writing" },
          { label: "Counting rules and worked examples — tested against this site's counter on 14 December 2026" },
        ]}
      />

    </>
  );
}
