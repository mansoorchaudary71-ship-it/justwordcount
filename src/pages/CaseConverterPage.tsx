import { PAGES } from '../data/pages';
import CaseConverterTool from '../components/CaseConverterTool';
import RelatedLinks from '../components/RelatedLinks';
import Reveal from '../components/Reveal';

export default function CaseConverterPage() {
  const meta = PAGES['case-converter'];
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
        <CaseConverterTool />
      </div>

      <Reveal className="mt-12">
      <section aria-labelledby="which-case">
        <h2
          id="which-case"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Which case should you use?
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">UPPERCASE</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              For headings, warnings and emphasis. Use sparingly in body
              text — all-caps is harder to read in long passages.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Title Case</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              For headings, titles and headlines. Small words such as “a”,
              “the” and “of” stay lowercase unless they open or close the
              title.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Sentence case</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              For normal writing. Only the first word of each sentence is
              capitalised — the standard for body text, emails and essays.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">lowercase</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              For code, file names, URLs and anywhere a system expects
              lowercase text.
            </p>
          </div>
          <div className="card-lift rounded-[20px] border border-line bg-white p-5">
            <h3 className="font-semibold text-ink">Capitalized Words</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">
              For headings where every word should start with a capital —
              unlike Title Case, small words such as “a” and “the” are
              capitalised too.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      <RelatedLinks current="case-converter" />
    </>
  );
}
