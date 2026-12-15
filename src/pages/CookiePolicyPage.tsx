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

export default function CookiePolicyPage() {
  const meta = PAGES['cookie-policy'];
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

      <Section id="what-heading" heading="What cookies and local storage are">
        <p>
          Cookies are small files a website asks your browser to store and
          send back on later visits. HTML5 localStorage is similar storage
          that stays in your browser and is read only by code on the same
          site. JustWordCount uses localStorage only — it sets no cookies.
        </p>
      </Section>

      <Section id="exact-heading" heading="Exact storage used on JustWordCount">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Essential / functional (localStorage):</strong> the word
            counter auto-saves your text and your word goal in your own
            browser so a reload can restore them. Clear deletes the saved
            text; Clear goal deletes the saved goal. Other tools do not
            save your text.
          </li>
          <li>
            <strong>Analytics cookies:</strong> none. The site loads no
            analytics scripts.
          </li>
          <li>
            <strong>Advertising cookies:</strong> none. The site runs no
            advertising — including no Google AdSense or DoubleClick DART
            cookies — today. If that ever changes, this policy will be
            updated first, with the opt-out controls that apply.
          </li>
        </ul>
        <p>
          Fonts are hosted on justwordcount.com, so no font service sees
          your visit either. See the{' '}
          <a
            href={hrefFor('privacy', 'cookie-policy')}
            className="font-medium text-royal hover:text-navy hover:underline"
          >
            privacy policy
          </a>{' '}
          for the full picture.
        </p>
      </Section>

      <Section id="manage-heading" heading="How to manage or clear storage">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Chrome:</strong> Settings → Privacy and security →
            Delete browsing data → tick “Cookies and other site data”.
          </li>
          <li>
            <strong>Edge:</strong> Settings → Privacy, search, and services
            → Clear browsing data → “Cookies and other site data”.
          </li>
          <li>
            <strong>Safari:</strong> Settings → Privacy → Manage Website
            Data, then remove justwordcount.com.
          </li>
          <li>
            <strong>Mobile browsers:</strong> open the browser settings,
            find Privacy, and clear site data for justwordcount.com.
          </li>
        </ul>
        <p>
          Clearing site data removes the saved counter text and goal from
          that browser. The tools keep working afterwards; there is no
          account to lose.
        </p>
      </Section>

      <Section id="operator-heading" heading="Questions about storage">
        <FounderCard />
      </Section>
    </>
  );
}
