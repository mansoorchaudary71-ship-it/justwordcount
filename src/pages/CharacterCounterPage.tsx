import { PAGE_FAQS, PAGES } from '../data/pages';
import WordCounterTool from '../components/WordCounterTool';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function CharacterCounterPage() {
  const meta = PAGES['character-counter'];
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
          emphasizeCharacters
          limitsHeading="Character limits, checked live"
          densityHeading="Keyword density of your text"
        />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-body">
        Every platform cuts you off at a different length — see the full{' '}
        <a
          href={hrefFor('guide-character-limits', 'character-counter')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          character limits guide
        </a>
        .
      </p>

      <Reveal className="mt-12">
      <section aria-labelledby="how-chars">
        <h2
          id="how-chars"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          How characters are counted
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">
              With spaces vs without spaces
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              “Characters with spaces” counts every character, including
              spaces, tabs and line breaks. “Characters without spaces”
              counts only letters, numbers and punctuation. Social platforms
              count spaces, so use the “with spaces” number for post limits.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">
              Why limits matter
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              X cuts posts at 280 characters, Instagram bios at 150, and
              Google shows about 60 characters of a page title and 160 of a
              description. The live limit bars above tell you exactly where
              your text stands.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="with-without">
        <h2
          id="with-without"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Characters with spaces or without — which number to use
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            The two numbers answer different questions. “With spaces”
            counts every character in your text, including spaces, tabs
            and line breaks — that is the number social platforms use, so
            it is the one to watch for posts, bios and captions. “Without
            spaces” counts only letters, numbers and punctuation. It is
            the number to use when a limit is about the writing itself —
            for example, some school assignments and translation quotes
            count characters without spaces.
          </p>
          <p>
            If you are unsure which one a limit means, assume “with
            spaces”: almost every platform counts spaces, and the{' '}
            <a
              href={hrefFor('guide-character-limits', 'character-counter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              character limits guide
            </a>{' '}
            lists the limits exactly as the platforms count them.
          </p>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="why-differ">
        <h2
          id="why-differ"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Why character counts differ between tools
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            Paste the same text into three counters and you can get three
            answers — usually because of spaces and emoji. Some tools
            count without spaces by default, some count each emoji as one
            character, and X weights emoji and Chinese, Japanese and
            Korean characters as two, and every link as 23 characters. This
            counter shows both the with-spaces and without-spaces counts,
            and counts an emoji as two characters, because it counts
            JavaScript string length — the same rule most platforms use.
          </p>
          <p>
            Line breaks are the other usual suspect: every line break
            counts as a character here, so a text with many short lines
            and blank lines counts higher than the same words run
            together. If you need the word count rather than the
            character count, the{' '}
            <a
              href={hrefFor('home', 'character-counter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              word counter
            </a>{' '}
            shows both. If two tools disagree, check which of these rules
            each one uses before deciding which number to trust.
          </p>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="limits-glance">
        <h2
          id="limits-glance"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Character limits at a glance
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            These are the limits people check most often — the full list,
            with bios, headlines and video limits, is in the{' '}
            <a
              href={hrefFor('guide-character-limits', 'character-counter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              character limits guide
            </a>
            :
          </p>
          <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-peri-soft/60">
                  <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                    Where
                  </th>
                  <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                    Characters
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr>
                  <td className="px-4 py-3">X (Twitter) post</td>
                  <td className="px-4 py-3 font-semibold text-ink">280</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">LinkedIn post</td>
                  <td className="px-4 py-3 font-semibold text-ink">3,000</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Instagram bio</td>
                  <td className="px-4 py-3 font-semibold text-ink">150</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Instagram caption</td>
                  <td className="px-4 py-3 font-semibold text-ink">2,200</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Meta title (displays best)</td>
                  <td className="px-4 py-3 font-semibold text-ink">About 60</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Meta description (displays best)</td>
                  <td className="px-4 py-3 font-semibold text-ink">About 160</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">SMS text message (per segment)</td>
                  <td className="px-4 py-3 font-semibold text-ink">160</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="when-matters">
        <h2
          id="when-matters"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          When a character count matters most
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            Four places where the count is not just nice to know. A social
            post over its limit will not publish at all. A bio over its
            limit is cut off mid-sentence, usually at the worst word. A
            meta title or description over its display length is truncated
            in search results, so the words that would have earned the
            click never show. And an SMS over 160 characters is sent as
            two messages — and charged as two, on plans that charge per
            message.
          </p>
          <p>
            In all four cases the fix is the same: check before you send,
            not after. Paste the text into the counter above, watch the
            “with spaces” number against the limit, and trim on your own
            terms. The{' '}
            <a
              href={hrefFor('guide-character-limits', 'character-counter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              character limits guide
            </a>{' '}
            has the full list, including the limits for Facebook, YouTube
            and TikTok.
          </p>
        </div>
      </section>
      </Reveal>

      <Faq
        items={PAGE_FAQS['character-counter']}
        heading="Frequently asked questions about the character counter"
      />

      <RelatedLinks current="character-counter" />
    </>
  );
}
