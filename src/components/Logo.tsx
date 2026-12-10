/**
 * JustWordCount logo mark — a geometric "W" (word / count) drawn as
 * strokes over a short tally bar, on a rounded tile in the site's
 * RONIN navy (#283B79 → #1B2A5F, v11). The mark is path-based
 * (no font glyph), so it renders identically everywhere — including
 * at 16px favicon size. The same geometry lives in public/favicon.svg.
 */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="JustWordCount logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="jwc-logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#283b79" />
          <stop offset="0.55" stopColor="#22336e" />
          <stop offset="1" stopColor="#1b2a5f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#jwc-logo-gradient)" />
      <path
        d="M16 18 L24 46 L32 26 L40 46 L48 18"
        fill="none"
        stroke="#ffffff"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="22" y="51" width="20" height="4" rx="2" fill="#ffffff" opacity="0.9" />
    </svg>
  );
}
