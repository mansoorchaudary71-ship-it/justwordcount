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
        Last updated: 15 December 2026.
      </p>

      <Section id="non-affiliation-heading" heading="Non-affiliation notice">
        <p>
          JustWordCount is an independent writing-tools website operated by
          Muhammad Mansoor Haider. It is not affiliated with, endorsed by,
          or an official service of any university, school, exam board
          (including IELTS, Cambridge or Hugo Award bodies), publisher, or
          social platform (including X, LinkedIn, Instagram, YouTube,
          TikTok or Facebook) mentioned in its guides.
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

      <Section id="operator-heading" heading="Who operates JustWordCount">
        <FounderCard />
      </Section>
    </>
  );
}
