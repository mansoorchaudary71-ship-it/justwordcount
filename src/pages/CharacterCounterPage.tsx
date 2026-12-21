import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import WordCounterTool from '../components/WordCounterTool';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import Reveal from '../components/Reveal';
import { hrefFor } from '../components/Header';

export default function CharacterCounterPage() {
  const meta = PAGES['character-counter'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="aa" />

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
              A post that runs long simply will not publish, a bio gets
              clipped mid-sentence, and a search listing shows only the
              opening of a title or description. The bars above place
              your draft against each ceiling before any of that happens.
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
            Below are the ceilings people run into most. For the longer
            list — bios, headlines, captions and video fields — open
            the{' '}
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

      
      <GuideSection id="tested-heading" heading="Test your text the way platforms count it">
        <p>
          Paste a line with emoji and watch both character numbers move.
          “Great job” followed by two party emoji, “you did it”, a
          thumbs-up with a skin tone and “well done!” reads as 41
          characters with spaces and 33 without. Each party emoji adds two
          characters and the thumbs-up with its skin tone adds four,
          because this counter measures the text units your browser stores.
          X also weights emoji as two, so the with-spaces figure is the one
          to compare against its 280 limit — but a skin-tone or joined
          emoji can cost more here than a single symbol suggests, so leave
          yourself a small margin when you post at the edge.
        </p>
        <p>
          Curly quotes and dashes count too. A short exchange with curly
          quotation marks, an apostrophe and an ellipsis — “Hello,” she
          said, and so on — comes to 45 characters with spaces and 38
          without. Word processors swap straight quotes for curly ones as
          you type, yet the count barely changes, because each mark still
          takes one character. What does change the count is invisible
          padding: double spaces after full stops, trailing spaces at line
          ends, and blank lines all add characters with spaces while adding
          no words at all.
        </p>
      </GuideSection>

      <GuideSection id="which-number-heading" heading="Choose with spaces or without spaces">
        <p>
          Reach for characters with spaces whenever a platform, a form or a
          search result sets the ceiling. X, LinkedIn, Instagram, YouTube
          and TikTok all count the spaces between your words, so a bio that
          fits without spaces can still overflow with them. The limit bars
          above use the with-spaces number for exactly that reason, and the{' '}
          <a href={hrefFor('guide-character-limits', 'character-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            character limits guide
          </a>{' '}
          lists each ceiling beside the field it belongs to.
        </p>
        <p>
          Use characters without spaces when a brief asks for it by name —
          some translation, abstract and application forms do — or when you
          compare two drafts and want the padding stripped out of the
          comparison. If a form gives you a limit and says nothing about
          spaces, assume spaces count and draft to the stricter number.
          You can always spend spare characters at the end; you cannot
          publish the ones a platform refuses. When words matter more than
          characters, switch back to the{' '}
          <a href={hrefFor('home', 'character-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          and watch both counts together.
        </p>
        <p>
          Meta titles and descriptions sit outside both rules. Google sets
          no fixed character limit for either; it trims what it shows to
          fit the screen, so roughly 60 characters of title and 160 of
          description is a display guide, not a wall. Draft to those
          figures, put the words that matter first, and accept that a
          longer title still exists on your page even when search results
          cut it short. Fix the capitalisation of that title in the{' '}
          <a href={hrefFor('case-converter', 'character-counter')} className="font-medium text-royal hover:text-navy hover:underline">
            case converter
          </a>{' '}
          before you measure it a second time.
        </p>
      </GuideSection>

      <GuideSection id="worked-examples-heading" heading="Worked examples: accents, other scripts and links">
        <p>
          Accented letters hide a trap. Typed normally, “café” measures
          four characters here. The same-looking word can also arrive as
          “cafe” plus a separate combining accent mark — text copied out
          of some PDFs and older apps turns up in that form — and then
          it measures five, although nothing on screen looks different.
          If a count is one higher than you can explain and the text
          contains accents, a decomposed letter is the first suspect;
          retyping the word usually settles it.
        </p>
        <p>
          Scripts without spaces behave differently again. The five
          Chinese characters in “我喜欢写作” count as five characters
          here, one each, and as a single word, because no whitespace
          separates them. “Hello 世界” reads as eight characters with
          spaces and seven without. X, by contrast, weights each of
          those Chinese characters as two, so the same greeting costs
          ten of its 280 there. A draft that mixes English with Chinese,
          Japanese or Korean therefore needs the weighted figure, not
          the raw one, before it is posted.
        </p>
        <p>
          Links are the mirror image. In “Read more at
          https://example.com/a-very-long-article-title today” this
          counter reports 64 characters with spaces, because the
          address alone is 45 characters long and every one of them is
          counted. X charges a flat 23 for any link, however long the
          address runs, so that sentence is cheaper there than it looks
          here. Joined emoji run the other way: a flag such as 🇵🇰 is
          built from two symbols and measures four characters, and a
          family emoji joined with invisible connectors measures eight,
          although each displays as one picture. Paste your exact draft
          above rather than estimating from how it looks — appearance
          and length part company precisely in these cases.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['character-counter']}
        heading="Frequently asked questions about the character counter"
      />

      <Sources
        verified={true}
        items={[
          { label: "X developer docs — counting characters, 280 weighted, emoji/CJK count 2, links count 23", href: "https://developer.x.com/en/docs/counting-characters" },
          { label: "Instagram Help — bio of up to 150 characters", href: "https://help.instagram.com/728994388226960" },
          { label: "LinkedIn Help — posts up to 3,000 characters", href: "https://www.linkedin.com/help/linkedin/answer/a525301/sharing-articles-or-links?lang=en" },
          { label: "Character examples — tested against this site's counter on 21 December 2026" },
        ]}
      />

    </>
  );
}
