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
        Last updated: 21 December 2026.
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
          The tools are provided “as is”, without any warranty. Each
          counter applies the counting rules published on this site, and
          the{' '}
          <a
            href={hrefFor('disclaimer', 'terms')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            disclaimer
          </a>{' '}
          explains those rules and where the outputs are estimates
          rather than exact figures. Different counters and different
          markers count differently, so treat the numbers as a guide,
          not as a guarantee of how any institution will count your
          text.
        </p>
        <p>
          We are not liable for any loss from using the tools — for example,
          an essay submitted over or under a word limit. Always check the
          count your institution asks for before you submit.
        </p>
      </TermsSection>

      <TermsSection id="use-heading" heading="Acceptable use">
        <p>
          Personal, classroom and editorial use is welcome: checking an
          essay against its brief, trimming a post to a platform limit,
          converting a heading to title case, or counting a manuscript
          chapter all sit squarely inside what these tools are for, and
          no permission or attribution is needed for that kind of use.
        </p>
        <p>
          What is not acceptable is misuse of the service itself. Use
          the tools for lawful purposes only. Do not try to break,
          overload or probe the site for weaknesses, do not scrape it or
          automate requests against it in a way that harms other
          visitors, and do not present a count from here as an official
          ruling, a certification, or someone else&apos;s work. Because
          counting happens on your own device, your text stays yours:
          we claim no rights over anything you type, paste or open in a
          tool, and using a tool grants us no licence over it.
        </p>
      </TermsSection>

      <TermsSection id="availability-heading" heading="Availability of a free service">
        <p>
          JustWordCount is free and carries no subscription, so it comes
          with no promise of uptime, speed or continued availability. A
          tool may be changed, moved or withdrawn, and the site may be
          unreachable during maintenance or a hosting fault, without
          notice. Keep your own copy of anything important: the counter
          box restores text from your browser after a reload, but that
          convenience is not a backup service and is not a substitute
          for saving your work in your own files.
        </p>
        <p>
          Guides link to outside pages — platform help centres and
          developer documentation, for example — so you can check a
          limit at its source. Those sites are run by their own owners
          under their own terms; a link here is a signpost, not an
          endorsement, and we are not responsible for what an external
          page says or for changes it makes after we linked to it.
        </p>
      </TermsSection>

      <TermsSection id="ip-heading" heading="Intellectual property & governing law">
        <p>
          The guides, tool design and original content on JustWordCount
          belong to JustWordCount (Muhammad Mansoor Haidar). Your own text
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
