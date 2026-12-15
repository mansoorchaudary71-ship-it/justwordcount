/**
 * JustWordCount logo mark — Option 4 "Cursor Tile" (chosen 2026-12-15):
 * white text lines and an amber typing cursor on a rounded tile, in the
 * site's deep blue + amber colours (#071b3a navy + #f59e0b amber). Path-based
 * (no font glyph), so it renders identically everywhere — including
 * at 16px favicon size. The same geometry lives in public/favicon.svg
 * and the generated PNG icons. `variant="dark"` flips the tile to
 * white with ink lines for dark backgrounds (footer).
 */
export default function Logo({
  className = '',
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const tile = variant === 'dark' ? '#ffffff' : '#071b3a';
  const lines = variant === 'dark' ? '#071b3a' : '#ffffff';
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="JustWordCount logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill={tile} />
      <rect x="14" y="18" width="24" height="7" rx="3.5" fill={lines} />
      <rect x="14" y="29.5" width="17" height="7" rx="3.5" fill={lines} />
      <rect x="14" y="41" width="21" height="7" rx="3.5" fill={lines} />
      <rect x="43" y="15" width="7" height="34" rx="3.5" fill="#f59e0b" />
    </svg>
  );
}
