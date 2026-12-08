import { PAGES } from '../data/pages';
import RelatedLinks from '../components/RelatedLinks';
import { hrefFor } from '../components/Header';

function PolicySection({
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

export default function PrivacyPage() {
  const meta = PAGES.privacy;
  return (
    <>
      <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
        {meta.intro}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">
        Last updated: 8 December 2026.
      </p>

      <PolicySection id="collect-heading" heading="What we collect">
        <p>
          Nothing about your text. The word counter, character counter and
          case converter run entirely in your browser — the text you type or
          paste never leaves your device, is never uploaded to a server, and
          is never stored or shared by us. There is no account, so there is
          no name, email or password on file for tool users.
        </p>
      </PolicySection>

      <PolicySection id="cookies-heading" heading="Cookies and tracking">
        <p>
          This tool sets no cookies of its own and runs no analytics by
          default. If analytics are ever added, this policy will be updated
          first and will say so plainly.
        </p>
        <p>
          One exception to know about: the page loads its fonts (Inter and
          Public Sans) from Google Fonts. When the page loads, your browser
          requests those font files from Google, as it does on most websites
          that use web fonts. Google may see that request, including your IP
          address, under Google&apos;s own privacy policy. No other third
          party is loaded by the tool pages.
        </p>
      </PolicySection>

      <PolicySection id="contact-heading" heading="If you contact us">
        <p>
          If you email us, we see whatever you send — usually your name, your
          email address and your message. We use it only to reply to you. We
          do not sell, share or publish contact emails, and we do not add
          them to any marketing list.
        </p>
        <p>
          The contact form on this site has no backend: pressing Send opens
          your own email app with the message addressed to us. Nothing is
          sent until you press Send in your own app. See the{' '}
          <a
            href={hrefFor('contact', 'privacy')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            contact page
          </a>{' '}
          for the details.
        </p>
      </PolicySection>

      <PolicySection id="changes-heading" heading="Changes to this policy">
        <p>
          If this policy changes, the “last updated” date above changes with
          it. Because the tool collects nothing about your text, most changes
          would only ever concern the contact email or the font loading
          described above.
        </p>
      </PolicySection>

      <RelatedLinks current="privacy" />
    </>
  );
}
