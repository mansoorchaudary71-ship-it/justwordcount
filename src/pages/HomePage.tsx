import { PAGES } from '../data/pages';
import WordCounterTool from '../components/WordCounterTool';
import Faq from '../components/Faq';

export default function HomePage() {
  const meta = PAGES.home;
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600">
        {meta.intro}
      </p>

      <div className="mt-6">
        <WordCounterTool />
      </div>

      <section aria-labelledby="how-heading" className="mt-12">
        <h2
          id="how-heading"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          How the counts work
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Words</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              A word is a run of characters separated by spaces. Hyphenated
              words count as one word, and numbers count as words. Extra
              spaces and blank lines never inflate the count.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Characters</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Characters are counted with spaces (every character, including
              spaces and line breaks) and without spaces. Use the character
              count to check social-media and meta limits.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Reading time</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Reading time is your word count divided by 238 words per
              minute, the average adult reading speed. Speaking time uses 150
              words per minute.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Privacy</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Everything is calculated in your browser. Your text is never
              uploaded, stored or shared with anyone — you can even use this
              page offline once it has loaded.
            </p>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
