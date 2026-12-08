import { PAGES } from '../data/pages';
import WordCounterTool from '../components/WordCounterTool';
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

      <RelatedLinks current="character-counter" />
    </>
  );
}
