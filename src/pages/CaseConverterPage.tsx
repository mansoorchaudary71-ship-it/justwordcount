import { PAGES } from '../data/pages';
import CaseConverterTool from '../components/CaseConverterTool';

export default function CaseConverterPage() {
  const meta = PAGES['case-converter'];
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-600">
        {meta.intro}
      </p>

      <div className="mt-6">
        <CaseConverterTool />
      </div>

      <section aria-labelledby="which-case" className="mt-12">
        <h2
          id="which-case"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Which case should you use?
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">UPPERCASE</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              For headings, warnings and emphasis. Use sparingly in body
              text — all-caps is harder to read in long passages.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Title Case</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              For headings, titles and headlines. Small words such as “a”,
              “the” and “of” stay lowercase unless they open or close the
              title.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">Sentence case</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              For normal writing. Only the first word of each sentence is
              capitalised — the standard for body text, emails and essays.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-semibold text-slate-900">lowercase</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              For code, file names, URLs and anywhere a system expects
              lowercase text.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
