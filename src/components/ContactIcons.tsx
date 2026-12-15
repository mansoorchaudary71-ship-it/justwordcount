/**
 * Inline WhatsApp / email icons for contact buttons and links.
 * Decorative only (aria-hidden) — the visible text label stays.
 * Colour follows the surrounding text via currentColor.
 */

type IconProps = { className?: string };

export function WhatsAppIcon({ className = 'h-4 w-4 shrink-0' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Speech bubble with tail */}
      <path d="M21 11.5a8.5 8.5 0 0 1-12.36 7.56L3 21l1.99-5.45A8.5 8.5 0 1 1 21 11.5Z" />
      {/* Phone handset inside the bubble */}
      <g transform="translate(7.1 7.1) scale(0.41)" fill="currentColor" stroke="none">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      </g>
    </svg>
  );
}

export function EmailIcon({ className = 'h-4 w-4 shrink-0' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}
