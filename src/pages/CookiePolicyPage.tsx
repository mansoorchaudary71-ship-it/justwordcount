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
        Last updated: 23 December 2026.
      </p>

      <Section id="what-heading" heading="What cookies and local storage are">
        <p>
          Cookies are small files a website asks your browser to store and
          send back on later visits. HTML5 localStorage is similar storage
          that stays in your browser and is read only by code on the same
          site. JustWordCount uses localStorage for the counter, and sets
          Google Analytics cookies only after you accept the consent
          banner.
        </p>
      </Section>

      <Section id="exact-heading" heading="Exact storage used on JustWordCount">
        <p>
          Three localStorage entries are listed below. Unlike a cookie,
          a localStorage entry is never attached to requests your
          browser sends; it sits on your device until something deletes
          it, and none of the three has an expiry date of its own.
          Analytics cookies, which exist only after you accept the
          consent banner, are described under the table.
        </p>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-peri-soft/60">
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  Storage key
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  What it holds
                </th>
                <th scope="col" className="px-4 py-3 font-display font-bold text-ink">
                  When it is removed
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="px-4 py-3 font-mono text-[13px]">jwc:counter-text-v1</td>
                <td className="px-4 py-3">
                  The text in the main counter box, auto-saved as you type
                  so a reload can restore it
                </td>
                <td className="px-4 py-3">
                  Pressing Clear, emptying the box, declining the storage
                  banner, or clearing site data
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-[13px]">jwc:word-goal-v1</td>
                <td className="px-4 py-3">
                  Your word goal, as a plain number
                </td>
                <td className="px-4 py-3">
                  Pressing Clear goal, declining the banner, or clearing
                  site data
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-[13px]">jwc:cookie-consent-v1</td>
                <td className="px-4 py-3">
                  Whether you accepted or declined the consent banner, so
                  it is shown only once and your analytics choice is
                  remembered
                </td>
                <td className="px-4 py-3">Clearing site data</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Analytics cookies:</strong> Google Analytics 4
            cookies (such as _ga and _ga_&lt;measurement-id&gt;), set only
            after you accept the consent banner, to measure visits. If
            you decline, or have not chosen yet, the analytics script
            does not load and these cookies are not set.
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

      <Section
        id="which-pages-heading"
        heading="Which pages save, and what declining does"
      >
        <p>
          Auto-save belongs to the main counter box, so it applies on
          every page that carries that box: the home page, the character
          counter, the character-limits checker and the essay, novel and
          resume guides. The sentence counter, paragraph counter, case
          converter, word-frequency counter, reading-time calculator and
          words-to-pages converter keep nothing between visits — reload
          one of those and its box starts empty.
        </p>
        <p>
          The banner shown on a first visit covers this storage and
          Google Analytics. Choosing Decline keeps analytics off,
          deletes the saved text and goal at that moment, and records
          the choice so the banner does not return. It does not switch auto-save off: if you then type
          in the counter box, the new text is saved again, exactly as
          the note under the box describes. To leave nothing behind,
          press Clear when you finish, or clear site data as described
          below. In a private or incognito window the browser may also
          discard this storage when the window closes, and if storage is
          unavailable altogether the counters still count — only the
          restore-after-reload behaviour is lost.
        </p>
        <p>
          You do not have to take this list on trust. In Chrome or Edge,
          open the developer tools, choose Application, then Local
          Storage, then this site&apos;s address: the entries above are
          the ones you should see, and deleting them there has the same
          effect as clearing site data.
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
          Clearing site data removes the saved counter text and goal,
          any Google Analytics cookies, and your stored consent choice
          from that browser, so the banner asks again on your next
          visit. The tools keep working afterwards; there is no account
          to lose.
        </p>
      </Section>

      <Section id="operator-heading" heading="Questions about storage">
        <FounderCard />
      </Section>
    </>
  );
}
