import { PAGES } from '../data/pages';
import WordCounterTool from '../components/WordCounterTool';

export default function CharacterCounterPage() {
  const meta = PAGES['character-counter'];
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600">
        {meta.intro}
      </p>

      <div className="mt-6">
        <WordCounterTool emphasizeCharacters />
      </div>

      <section aria-labelledby="how-chars" className="mt-12">
        <h2
          id="how-chars"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          How characters are counted
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">
              With spaces vs without spaces
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              “Characters with spaces” counts every character, including
              spaces, tabs and line breaks. “Characters without spaces”
              counts only letters, numbers and punctuation. Social platforms
              count spaces, so use the “with spaces” number for post limits.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">
              Why limits matter
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              X cuts posts at 280 characters, Instagram bios at 150, and
              Google shows about 60 characters of a page title and 160 of a
              description. The live limit bars above tell you exactly where
              your text stands.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
