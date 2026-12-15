import { PAGES } from '../data/pages';
import { hrefFor } from '../components/Header';

function TermsSection({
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

export default function TermsPage() {
  const meta = PAGES.terms;
  return (
    <>
      <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
        {meta.intro}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">
        Last updated: 15 December 2026.
      </p>

      <TermsSection id="service-heading" heading="The service">
        <p>
          JustWordCount provides free writing tools and guides, including
          word, character, sentence and paragraph counters, a case
          converter, a words-to-pages converter, a reading-time calculator
          and a word-frequency counter. The tools run in your browser.
          There is no account and no subscription.
        </p>
      </TermsSection>

      <TermsSection id="asis-heading" heading="Accuracy of counts & estimates">
        <p>
          The tools are provided “as is”, without any warranty. Counts
          follow the rules stated on the site — a word is a run of
          characters with no whitespace in it, hyphenated words count as
          one, numbers count as words, and abbreviations such as “Mr.”
          count as sentence ends. The word counter auto-saves your text
          and word goal in your own browser storage; Clear deletes the
          saved text and Clear goal deletes the saved goal.
          Different counters and different markers count differently, so
          treat the numbers as a guide, not as a guarantee of how any
          institution will count your text.
        </p>
        <p>
          We are not liable for any loss from using the tools — for example,
          an essay submitted over or under a word limit. Always check the
          count your institution asks for before you submit.
        </p>
      </TermsSection>

      <TermsSection id="use-heading" heading="Acceptable use">
        <p>
          Use the tools for lawful purposes. Do not try to break the site,
          do not automate requests against it in a way that harms other
          visitors, and do not present the tool&apos;s output as someone
          else&apos;s work or certification. Your text stays yours: we do
          not claim any rights over anything you type or paste.
        </p>
      </TermsSection>

      <TermsSection id="ip-heading" heading="Intellectual property & governing law">
        <p>
          The guides, tool design and original content on JustWordCount
          belong to JustWordCount (Muhammad Mansoor Haider). Your own text
          stays yours — we claim no rights over anything you type or
          paste. These terms are governed by the laws of Pakistan, with
          Lahore as the jurisdiction.
        </p>
      </TermsSection>
      <TermsSection id="changes-heading" heading="Changes">
        <p>
          We may change these terms or the tools at any time — for example,
          to fix a counting rule or add a tool. The “last updated” date
          above changes with the terms. If you do not agree with the terms,
          do not use the site.
        </p>
        <p>
          Questions about these terms? See the{' '}
          <a
            href={hrefFor('contact', 'terms')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            contact page
          </a>{' '}
          or read the{' '}
          <a
            href={hrefFor('privacy', 'terms')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            privacy policy
          </a>
          .
        </p>
      </TermsSection>
    </>
  );
}
