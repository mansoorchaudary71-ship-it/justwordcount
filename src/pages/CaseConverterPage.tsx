import { HOWTO_STEPS, PAGE_FAQS, PAGES } from '../data/pages';
import Hero from '../components/Hero';
import CaseConverterTool from '../components/CaseConverterTool';
import Faq from '../components/Faq';
import Sources from '../components/Sources';
import GuideSection from '../components/GuideSection';
import { hrefFor } from '../components/Header';
import Reveal from '../components/Reveal';

export default function CaseConverterPage() {
  const meta = PAGES['case-converter'];
  return (
    <>
      <Hero h1={meta.h1} intro={meta.intro} emblem="aa-case" />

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

      <Reveal className="mt-12">
      <section aria-labelledby="how-to-use">
        <h2
          id="how-to-use"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          How to use the case converter
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <ol className="list-decimal space-y-2 pl-5">
            {HOWTO_STEPS['case-converter']!.map((step) => (
              <li key={step.name}>
                <strong>{step.name}:</strong> {step.text}
              </li>
            ))}
          </ol>
          <p>
            If the result is not quite right, pick a different case:
            converting again from the same pasted text is free, and the
            original is never changed unless you replace it. The converter
            works on any length of text, from a single heading to a whole
            document — and because the conversion happens in your browser,
            nothing you paste is uploaded or stored.
          </p>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="title-vs-capitalized">
        <h2
          id="title-vs-capitalized"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          Title Case or Capitalized Words — which one do you need?
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            The two look almost the same, and the difference is the small
            words. Title Case leaves words such as “a”, “an”, “the”,
            “and”, “or”, “of” and “in” lowercase — unless they open or
            close the title. So “the lord of the rings” becomes “The Lord
            of the Rings”. Capitalized Words capitalises every word with no
            exceptions, so the same text becomes “The Lord Of The Rings”.
          </p>
          <p>
            Use Title Case for book titles, article headlines and headings
            that follow publishing style — it is what readers expect. Use
            Capitalized Words for labels, buttons and headings where every
            word should look the same weight, or where a style guide asks
            for it. If you are writing for a publication, check its style
            guide: some house styles capitalise “and” and “the” where
            others do not. And if the title is for a social post, check its
            length first with the{' '}
            <a
              href={hrefFor('character-counter', 'case-converter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              character counter
            </a>{' '}
            — X cuts posts at 280 characters.
          </p>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="when-not-upper">
        <h2
          id="when-not-upper"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          When not to use UPPERCASE
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            All-caps is the loudest case, and it reads the slowest. It
            works for a short warning, a label or a heading of a few words
            — “SALE ENDS FRIDAY” is fine. A whole paragraph in capitals is
            harder to read, because the eye uses the shape of lowercase
            letters to recognise words, and it reads as shouting in emails
            and messages. Screen readers can also read all-caps text
            letter by letter, which makes it harder to listen to.
          </p>
          <p>
            If you have pasted text that arrived in all-caps — from a PDF,
            a form or a colleague — Sentence case is usually the fix: it
            restores normal capitalisation in one click, and you can then
            check the length with the{' '}
            <a
              href={hrefFor('home', 'case-converter')}
              className="font-medium text-royal hover:text-navy hover:underline"
            >
              word counter
            </a>
            .
          </p>
        </div>
      </section>
      </Reveal>

      <Reveal className="mt-12">
      <section aria-labelledby="leaves-alone">
        <h2
          id="leaves-alone"
          className="text-2xl font-bold tracking-tight text-ink"
        >
          What the converter leaves alone
        </h2>
        <div className="mt-3 max-w-3xl space-y-3 leading-relaxed text-body">
          <p>
            Numbers, punctuation and spacing are never changed — only the
            case of letters moves. Your line breaks stay where they were,
            and double spaces are kept as they are. The one thing to watch
            is acronyms: Title Case, Sentence case and Capitalized Words
            all lowercase the text first, so “NASA” becomes “Nasa”. If a
            word must stay in capitals, fix it after converting, or convert
            that word on its own with UPPERCASE.
          </p>
        </div>
      </section>
      </Reveal>

      
      <GuideSection id="styles-heading" heading="Match the case to the style you follow">
        <p>
          Title Case here capitalises every word except small words — a,
          an, the, and, but, or, for, nor, on, at, to, by, in, of, with,
          from and as — unless a small word opens or closes the title. That
          gives you “Just Some Words with No Full Stop at All” from a plain
          lowercase line. Style guides differ at the edges: some capitalise
          prepositions of four letters or more, some keep every preposition
          lowercase, and some capitalise the word after a colon. Treat the
          result as a strong first pass, then adjust the handful of words
          your house style treats differently.
        </p>
        <p>
          Capitalized Words takes the opposite approach and lifts every
          word, small ones included, which suits labels, buttons and short
          headings where “With” and “The” look better raised. Sentence case
          suits headings in documents, help pages and product interfaces:
          only the first word and proper nouns carry capitals, so the line
          reads like a sentence rather than a title. UPPERCASE shouts, so
          save it for short labels and warnings; lowercase suits usernames,
          file names and code, where capitals can break a match.
        </p>
      </GuideSection>

      <GuideSection id="watch-heading" heading="Fix what conversion flattens">
        <p>
          Conversion lowercases your text first, so anything that earned its
          capitals loses them. An acronym comes back as an ordinary word —
          the initials in “Washington, D.C.” return as “D.c.” in Title
          Case — and a name inside a sentence-case line drops to lowercase
          unless it opens the sentence. Paste, convert, then scan for
          names, acronyms and product names and restore the ones that
          matter. That thirty-second pass beats retyping a heading by hand
          and missing a word in the middle.
        </p>
        <p>
          Punctuation can trip the first letter of a word. A word after an
          opening curly quote stays lowercase in Title Case, because the
          quote mark, not a letter, starts the token — so “hello,” inside
          quotation marks needs a manual lift if your style wants it
          raised. Hyphenated compounds keep their second half lowercase
          too: “well-known” becomes “Well-known”, not “Well-Known”. Some
          styles capitalise both halves, so check compounds against your
          guide. Numbers, web addresses and email addresses pass through
          with their letters converted, which can break a case-sensitive
          link, so convert headings and labels rather than whole documents
          that carry URLs. Count the finished heading in the{' '}
          <a href={hrefFor('character-counter', 'case-converter')} className="font-medium text-royal hover:text-navy hover:underline">
            character counter
          </a>{' '}
          if a platform or a search result will trim it, and keep the{' '}
          <a href={hrefFor('home', 'case-converter')} className="font-medium text-royal hover:text-navy hover:underline">
            word counter
          </a>{' '}
          open when a title also carries a word limit.
        </p>
      </GuideSection>

      <Faq
        items={PAGE_FAQS['case-converter']}
        heading="Frequently asked questions about the case converter"
      />

      <Sources
        verified={true}
        items={[
          { label: "Case rules and examples — tested against this site's converter on 14 December 2026; style guides differ on small words and compounds, so check yours" },
        ]}
      />

    </>
  );
}
