import { PAGES } from '../data/pages';
import { hrefFor } from '../components/Header';
import FounderCard from '../components/FounderCard';

function Section({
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

export default function DisclaimerPage() {
  const meta = PAGES.disclaimer;
  return (
    <>
      <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
        {meta.intro}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">
        Last updated: 21 December 2026.
      </p>

      <Section id="non-affiliation-heading" heading="Non-affiliation notice">
        <p>
          JustWordCount is an independent writing-tools website operated by
          Muhammad Mansoor Haidar. It is not affiliated with, endorsed by,
          or an official service of any university, school, exam board
          (including IELTS, Cambridge or Hugo Award bodies), publisher, or
          social platform (including X, LinkedIn, Instagram, YouTube,
          TikTok or Facebook) mentioned in its guides. Those names are
          used only so you can tell which service a limit or rule belongs
          to; each name and trademark remains the property of its owner,
          and naming a service here does not mean that service approves
          of, sponsors, or has checked anything on this site.
        </p>
      </Section>

      <Section
        id="exact-estimate-heading"
        heading="Which numbers are exact, and which are estimates"
      >
        <p>
          The counters themselves are exact, but only under the counting
          rules stated above: paste the same text twice and you get the
          same figure both times. The estimate lies in whether those
          rules match the rules of whoever will judge your work. A marker
          who excludes the reference list, or a form that ignores spaces,
          will produce a different total from identical words, and
          neither total is wrong — they are answers to different
          questions.
        </p>
        <p>
          Converters and timers involve a second layer of approximation.
          The words-to-pages converter assumes 250 words on a
          double-spaced page and 500 on a single-spaced page, which is
          why it lets you change that figure: a page of dialogue, a page
          of dense argument and a page with a large table hold very
          different amounts of writing. Reading time assumes 238 words
          per minute and speaking time 150, both averages across many
          readers and speakers. Your own pace, the difficulty of the
          material and how much you pause will move the real time either
          way, so treat those outputs as planning figures rather than
          promises about a particular performance or deadline.
        </p>
      </Section>

      <Section
        id="uploaded-heading"
        heading="Uploaded documents can count differently"
      >
        <p>
          If you open a file in the counter instead of pasting, only part
          of the document may reach the counting box. Plain-text (.txt)
          files are read as they are. Word (.docx) files contribute
          their main body text only: headers, footers, footnotes,
          comments and text boxes are left out, files over 5 MB are
          refused, and PDFs are not supported at all. So if your
          document keeps words in a footnote or a running header, the
          figure here will be lower than a total that includes them.
          When a submission rule cares about those parts, count them
          separately and add them yourself.
        </p>
      </Section>

      <Section id="estimates-heading" heading="Counts and guides are estimates">
        <p>
          Counts follow the rules stated on the site: a word is a run of
          characters with no whitespace in it, hyphenated words count as
          one, numbers count as words, and abbreviations such as “Mr.”
          count as sentence ends. Different counters, markers and
          institutions count differently — headings, references, quotes
          and tables may be included or excluded by rules we cannot see.
        </p>
        <p>
          Guide figures such as essay lengths, character limits and words
          per page are planning estimates checked against primary or
          clearly labelled reported sources. Platforms change limits
          without notice, so confirm any limit that matters on the
          platform itself.
        </p>
      </Section>

      <Section id="liability-heading" heading="No liability for submissions">
        <p>
          We are not liable for any loss from using the tools or guides —
          for example, work submitted over or under a word limit, or a
          post trimmed to a limit that had changed. Always check the
          count and the limit your institution or platform asks for
          before you submit. See also the{' '}
          <a
            href={hrefFor('terms', 'disclaimer')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            terms of use
          </a>{' '}
          and{' '}
          <a
            href={hrefFor('privacy', 'disclaimer')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            privacy policy
          </a>
          .
        </p>
      </Section>

      <Section
        id="before-submit-heading"
        heading="Before you submit, and reporting a wrong count"
      >
        <p>
          Three checks prevent most surprises. First, read your brief or
          the platform&apos;s own help for what is included in its count
          and whether its limit is a minimum, a maximum or a target with
          a tolerance. Second, leave a small margin instead of landing
          exactly on the boundary, because a recount under slightly
          different rules can tip an exact figure over. Third, where the
          receiving system shows its own count — a submission portal, a
          post editor, an application form — that display is the one
          that decides, whatever any outside counter said.
        </p>
        <p>
          If a count here still looks wrong, tell us through the{' '}
          <a
            href={hrefFor('contact', 'disclaimer')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            contact page
          </a>
          . A short sample that reproduces the problem, the figure you
          expected and the figure shown are enough; please do not email a
          full manuscript, coursework or anything confidential. Reports
          with a reproducible sample are how counting rules get fixed.
        </p>
      </Section>

      <Section id="operator-heading" heading="Who operates JustWordCount">
        <FounderCard />
      </Section>
    </>
  );
}
