/**
 * Sources list shown at the foot of content pages. Every external claim
 * on the page traces to one of these; the verification line is only
 * passed in when each claim on that page was checked.
 */
export default function Sources({
  items,
  verified,
  updated,
}: {
  items: { label: string; href?: string }[];
  verified?: boolean;
  updated?: string;
}) {
  return (
    <section aria-labelledby="sources-heading" className="mt-12">
      <h2 id="sources-heading" className="text-2xl font-bold tracking-tight">
        Sources
      </h2>
      {verified && (
        <p className="mt-2 text-sm text-muted">
          Last verified 14 December 2026.
        </p>
      )}
      {!verified && updated && (
        <p className="mt-2 text-sm text-muted">
          {`Last updated: ${updated}.`}
        </p>
      )}
      <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-5 text-sm leading-relaxed text-body">
        {items.map((s) => (
          <li key={s.label}>
            {s.href ? (
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-royal hover:text-navy hover:underline"
              >
                {s.label}
              </a>
            ) : (
              s.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
