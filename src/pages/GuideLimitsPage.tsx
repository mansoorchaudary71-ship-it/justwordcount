import { PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import WordCounterTool from '../components/WordCounterTool';
import { hrefFor } from '../components/Header';

const LIMIT_ROWS: { platform: string; what: string; limit: string }[] = [
  { platform: 'X (Twitter)', what: 'Post', limit: '280' },
  { platform: 'X (Twitter)', what: 'Bio', limit: '160' },
  { platform: 'LinkedIn', what: 'Post', limit: '3,000' },
  { platform: 'LinkedIn', what: 'Headline', limit: '220' },
  { platform: 'Instagram', what: 'Bio', limit: '150' },
  { platform: 'Instagram', what: 'Caption', limit: '2,200' },
  { platform: 'Facebook', what: 'Post', limit: '63,206' },
  { platform: 'YouTube', what: 'Video title', limit: '100' },
  { platform: 'YouTube', what: 'Video description', limit: '5,000' },
  { platform: 'TikTok', what: 'Bio', limit: '80' },
  { platform: 'TikTok', what: 'Caption', limit: '2,200' },
  { platform: 'Google', what: 'Meta title (displays best)', limit: '~60' },
  { platform: 'Google', what: 'Meta description (displays best)', limit: '~160' },
];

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

export default function GuideLimitsPage() {
  const meta = PAGES['guide-character-limits'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="at" />

      <div className="mt-6">
        <WordCounterTool
          emphasizeCharacters
          limitsHeading="Your text against the character limits"
          densityHeading="Keyword density of the text you check"
        />
      </div>

      <GuideSection id="direct-answer-heading" heading="Answer first: the limits that catch you">
        <p>
          An X post stops at 280 weighted characters, a LinkedIn post at
          3,000 characters, an Instagram bio at 150 and its caption at
          2,200, a YouTube title at 100 and its description at 5,000.
          Paste your draft into the checker at the top of this page and
          read the bars before you post: the with-spaces count decides,
          because platforms count the spaces between your words. Where a
          platform publishes no official figure, the table below says so,
          and the editor in the app has the final word.
        </p>
        <p>
          Two kinds of limit share this page, and mixing them up wastes
          effort. A hard limit refuses or truncates your text: cross it
          and something breaks. A display limit only hides the tail:
          search results trim long titles and descriptions, feeds fold
          long captions behind a more link, and your full text still
          exists. Draft hard-limit fields to fit, and draft display-limit
          fields so the opening carries the point before the fold.
        </p>
      </GuideSection>

      <GuideSection id="table-heading" heading="The limits, all in one place">
        <p>
          Limits checked December 2026. Platforms do change them — TikTok
          captions, for example, grew from 300 to 2,200 characters — so if a
          platform announces a change, this page is updated.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Platform
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  What
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Characters
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {LIMIT_ROWS.map((r) => (
                <tr key={`${r.platform}-${r.what}`}>
                  <td className="px-4 py-3 font-medium text-ink">{r.platform}</td>
                  <td className="px-4 py-3">{r.what}</td>
                  <td className="px-4 py-3 font-semibold text-ink tabular-nums">
                    {r.limit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection id="spaces-heading" heading="Spaces count — and meta limits are soft">
        <p>
          Almost every platform counts spaces as characters, so the
          “characters with spaces” number is the one to watch. The live bars
          in the checker above use that number. One exception: X weights
          characters — emoji and Chinese, Japanese and Korean characters
          count as 2, and every link counts as 23 — see{' '}
          <a
            href="https://developer.x.com/en/docs/counting-characters"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            how X counts characters
          </a>{' '}
          in X&apos;s developer docs.
        </p>
        <p>
          Meta titles and descriptions are the exception: they are not hard
          limits. Google displays roughly the first 60 characters of a title
          and 160 of a description; longer text still exists on the page, it
          just gets cut off with “…” in the search results.
        </p>
      </GuideSection>

      <GuideSection id="trim-heading" heading="Trimming a post that is too long">
        <p>
          Cut the same way you would cut an essay: drop filler words first
          (“really”, “very”, “just”), shorten the introduction, and replace
          wordy phrases with short ones. If a post is only a few characters
          over, swapping “and” for “&amp;” or removing a hashtag often does
          it. For X, a thread (a second connected post) beats cramming
          everything into one.
        </p>
      </GuideSection>

      <GuideSection id="bios-heading" heading="Character limits for bios and profiles">
        <p>
          Bios are where limits bite hardest, because there is no “see
          more” — a bio that is too long gets cut off, usually
          mid-sentence. X bios allow 160 characters, Instagram bios 150,
          and TikTok bios only 80, so the same bio rarely fits all three
          as written. LinkedIn is the exception: the headline allows 220
          characters, and the “About” section is long enough that the
          limit almost never matters.
        </p>
        <p>
          Write the bio for the tightest limit first — TikTok&apos;s 80
          characters — and it will fit everywhere. Put the most important
          words first: a name, what you do, and one link or call to
          action. Paste the bio into the checker above to see exactly
          where it stands on each platform.
        </p>
      </GuideSection>

      <GuideSection id="video-heading" heading="Character limits for video titles and descriptions">
        <p>
          YouTube video titles allow 100 characters, but only about the
          first 60 show in search results — the rest is cut off, just
          like a meta title. Put the important words first: the topic, and
          then the detail. Video descriptions allow 5,000 characters, and
          only the first two or three lines show before the “...more”
          link, so the opening should say what the video is and why to
          watch it.
        </p>
        <p>
          TikTok captions allow 2,200 characters, the same as Instagram
          captions — long enough for a full sentence or two, and for
          hashtags. Hashtags count towards the limit on both platforms, so
          a caption with ten long hashtags can run out of room before the
          sentence ends. Count the whole caption, hashtags included, in
          the checker above.
        </p>
      </GuideSection>

      

      <GuideSection id="official-heading" heading="Tell official limits from reported ones">
        <p>
          X publishes its counting rules for developers: most letters
          count one, emoji and Chinese, Japanese and Korean characters
          count two, and every link counts 23 however long the address
          runs. LinkedIn Help states the 3,000-character post limit, while
          its 220-character headline is enforced by the profile editor
          rather than stated in public help. Instagram Help states the
          150-character bio, and Meta developer documentation states the
          2,200-character caption. YouTube Help states the 100-character
          title and 5,000-character description.
        </p>
        <p>
          Other familiar figures carry no official stamp. Facebook post
          length is widely reported at 63,206 characters, yet Meta
          publishes no number. TikTok documents a 2,200-unit caption for
          posting through its developer interface, while the limit inside
          the app goes unpublished and reports put it higher; its
          80-character bio is likewise editor-enforced. Treat reported
          figures as planning guides, keep a margin when a launch depends
          on the exact ceiling, and trust the counter inside the app when
          the two disagree. Measure a draft here, then shorten it with the{' '}
          <a href={hrefFor('character-counter', 'guide-character-limits')} className="font-medium text-royal hover:text-navy hover:underline">
            character counter
          </a>{' '}
          open beside your post, and return to the{' '}
          <a href={hrefFor('home', 'guide-character-limits')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          when a brief limits words instead.
        </p>
      </GuideSection>

      <GuideSection id="trim-examples-heading" heading="Trimming worked examples: two bios and a title">
        <p>
          A TikTok bio shows how little cutting a tight limit usually
          needs. “Writer, teacher and mum of two. I post short stories
          every Friday. Commissions open!” runs to 84 characters, four
          over the 80 the editor allows. Swapping “and” for an
          ampersand, dropping the family detail and tightening the
          middle sentence gives “Writer &amp; teacher. Short stories
          every Friday. Commissions open!” at 63 — inside the limit
          with room to spare, and nothing a visitor needed has been
          lost. Notice that the spaces and full stops were counted at
          every step; trimming words while forgetting punctuation is
          how drafts end up a character or two over.
        </p>
        <p>
          Separators cost characters too. An Instagram bio written as
          “Lahore-based writer | Essays, short stories and book reviews
          | New post every Sunday | DM for commissions and
          collaborations” measures 124 characters, so it fits the
          150-character bio with 26 to spare — but the three vertical
          bars and the spaces around them account for nine of that
          total. Replacing “ | ” with a line break keeps the same tidy
          separation for one character instead of three, which is often
          the difference between fitting a location or a link and
          leaving it out.
        </p>
        <p>
          Video titles fail in the opposite direction: they fit, yet
          still get cut. “How to Count Words in an Essay: A Complete
          Step-by-Step Guide for Students” is 74 characters, comfortably
          inside YouTube&apos;s 100, but only about the first 60 show in
          search results, which slices this one off mid-word at “Guid”.
          Moving the audience forward — “Essay Word Count for Students:
          A Complete Step-by-Step Guide” — puts the deciding words
          inside the visible portion and lets the tail be the part that
          disappears. Draft to the display length first, then check the
          hard limit, not the other way round.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['guide-character-limits']}
        heading="Frequently asked questions about character limits"
      />

      <p className="mt-8 text-sm leading-relaxed text-body">
        Counting words instead? Use the{' '}
        <a
          href={hrefFor('home', 'guide-character-limits')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          free word counter
        </a>{' '}
        or read{' '}
        <a
          href={hrefFor('guide-essay-word-count', 'guide-character-limits')}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          how to count words for an essay
        </a>
        .
      </p>

      <Sources
        updated="21 December 2026"
        items={[
          { label: "X developer docs — counting characters", href: "https://developer.x.com/en/docs/counting-characters" },
          { label: "LinkedIn Help — posts up to 3,000 characters", href: "https://www.linkedin.com/help/linkedin/answer/a525301/sharing-articles-or-links?lang=en" },
          { label: "Instagram Help — bio of up to 150 characters", href: "https://help.instagram.com/728994388226960" },
          { label: "Instagram Help — up to 5 hashtags on a post", href: "https://help.instagram.com/351460621611097" },
          { label: "YouTube Help — title limit 100 characters, description limit 5,000 characters", href: "https://support.google.com/youtube/answer/57404?co=GENIE.Platform%3DiOS" },
          { label: "Facebook 63,206, TikTok in-app caption and bio, and LinkedIn headline figures are reported or editor-enforced, not published by the platforms" },
        ]}
      />

    </>
  );
}
