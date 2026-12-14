import { PAGES } from '../data/pages';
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
        Last updated: 14 December 2026.
      </p>

      <PolicySection id="collect-heading" heading="What we collect">
        <p>
          The tools run in your browser and the text you type or paste is
          not uploaded to us. The word counter auto-saves your text and
          your word goal in your own browser storage (localStorage), so
          reloading the page can restore them. Pressing Clear deletes the
          saved text; pressing Clear goal deletes the saved goal. Other
          tools on the site do not save your text. There is no account,
          so tool use creates no name, email or password record with us.
        </p>
        <p>
          Files you open in the word counter (.txt or .docx) are read in
          your browser and the file is not sent to a server. Text read
          from the file enters the counter, so the auto-save described
          above then applies to that text.
        </p>
      </PolicySection>

      <PolicySection id="cookies-heading" heading="Cookies and tracking">
        <p>
          The site code sets no cookies and loads no analytics or
          advertising scripts. If that changes, this policy will be
          updated and the date above will change with it.
        </p>
        <p>
          The fonts on this site (Inter and Public Sans) are hosted on
          justwordcount.com, so your browser downloads them from this
          site rather than a font service. Loading any web page still
          involves your browser requesting files from the site host;
          this policy does not describe the host's own server records.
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
          If this policy changes, the “last updated” date above changes
          with it. Check this page when you want the current wording.
        </p>
      </PolicySection>
    </>
  );
}
