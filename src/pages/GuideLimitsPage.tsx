import { PAGE_FAQS, PAGES } from '../data/pages';
import Faq from '../components/Faq';
import RelatedLinks from '../components/RelatedLinks';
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
          limitsHeading="Your text against the character limits"
          densityHeading="Keyword density of the text you check"
        />
      </div>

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

      <RelatedLinks current="guide-character-limits" />
    </>
  );
}
