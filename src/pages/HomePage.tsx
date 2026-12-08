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
        <p className="hero-eyebrow">Free · No sign-up · Private</p>
        <h1 className="text-gradient mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          {meta.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
          {meta.intro}
        </p>
      </div>

      <div className="mt-6">
        <WordCounterTool />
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
              words per minute.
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

      <Faq />

      <RelatedLinks current="home" />
    </>
  );
}
