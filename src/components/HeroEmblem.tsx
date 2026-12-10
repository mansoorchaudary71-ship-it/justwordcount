/**
 * HeroEmblem — the creative visual in the hero's product-photo position.
 * RONIN's banner puts the product on the right of the headline; here each
 * page gets a typographic emblem that suits it, built in pure CSS/SVG —
 * no images, no external assets, no emojis. A large display glyph in
 * RONIN navy sits on a soft rounded tile, with a lighter offset "ghost"
 * copy behind it for depth. Decorative only (aria-hidden).
 */
import type { ReactNode } from 'react';

export type EmblemVariant =
  | 'w'
  | 'aa'
  | 'aa-case'
  | 'sentence'
  | 'pages'
  | 'page'
  | 'para'
  | 'clock'
  | 'bars'
  | 'doc'
  | 'book'
  | 'thousand'
  | 'at'
  | 'resume';

type LetterSize = 'xl' | 'lg' | 'md';

function LetterGlyph({
  children,
  size = 'xl',
}: {
  children: ReactNode;
  size?: LetterSize;
}) {
  return (
    <span
      className={`hero-emblem-letter hero-emblem-letter--${size}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 96 96"
      className="hero-emblem-icon"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Glyph({ variant }: { variant: EmblemVariant }) {
  switch (variant) {
    case 'w':
      return <LetterGlyph size="xl">W</LetterGlyph>;
    case 'aa':
      return <LetterGlyph size="lg">Aa</LetterGlyph>;
    case 'aa-case':
      // Mixed case on purpose: the small "a" in royal shows the change,
      // the big "A" in navy is the result — visually distinct from the
      // Character Counter's uniform navy "Aa".
      return (
        <LetterGlyph size="lg">
          <span className="text-royal">a</span>
          <span>A</span>
        </LetterGlyph>
      );
    case 'para':
      // Drawn pilcrow: the font "¶" renders as a "P" at display sizes,
      // so the mark is drawn as strokes — stem + bowl — like a real ¶.
      return (
        <LineIcon>
          <path d="M58 14v70" />
          <path d="M58 14C42 14 34 20 34 28c0 8 8 14 24 14" />
        </LineIcon>
      );
    case 'at':
      return <LetterGlyph size="xl">@</LetterGlyph>;
    case 'thousand':
      return <LetterGlyph size="md">1000</LetterGlyph>;
    case 'sentence':
      return (
        <LineIcon>
          <path d="M18 26h60" />
          <path d="M18 46h60" />
          <path d="M18 66h36" />
          <circle cx="68" cy="66" r="6.5" fill="currentColor" stroke="none" />
        </LineIcon>
      );
    case 'pages':
      return (
        <LineIcon>
          <rect x="30" y="14" width="48" height="60" rx="8" />
          <rect
            x="18"
            y="24"
            width="48"
            height="60"
            rx="8"
            fill="#f6f1ee"
          />
          <path d="M28 40h28" />
          <path d="M28 52h28" />
          <path d="M28 64h18" />
        </LineIcon>
      );
    case 'page':
      return (
        <LineIcon>
          <rect x="22" y="10" width="52" height="76" rx="8" />
          <path d="M32 30h32" />
          <path d="M32 46h32" />
          <path d="M32 62h32" />
          <path d="M32 74h18" />
        </LineIcon>
      );
    case 'clock':
      return (
        <LineIcon>
          <circle cx="48" cy="48" r="34" />
          <path d="M48 30v18l14 8" />
        </LineIcon>
      );
    case 'bars':
      return (
        <svg
          viewBox="0 0 96 96"
          className="hero-emblem-icon"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="16" y="58" width="13" height="26" rx="3" />
          <rect x="35" y="46" width="13" height="38" rx="3" />
          <rect x="54" y="34" width="13" height="50" rx="3" />
          <rect x="73" y="22" width="13" height="62" rx="3" />
        </svg>
      );
    case 'doc':
      return (
        <LineIcon>
          <path d="M30 10h24l18 18v50a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" />
          <path d="M54 10v18h18" />
          <path d="M32 48h28" />
          <path d="M32 62h28" />
          <path d="M32 74h16" />
        </LineIcon>
      );
    case 'book':
      return (
        <LineIcon>
          <path d="M48 24C40 15 28 13 16 15v56c12-2 24 0 32 8 8-8 20-10 32-8V15C68 13 56 15 48 24z" />
          <path d="M48 24v55" />
        </LineIcon>
      );
    case 'resume':
      return (
        <LineIcon>
          <rect x="20" y="12" width="56" height="72" rx="8" />
          <rect x="32" y="26" width="12" height="12" rx="2" fill="currentColor" stroke="none" />
          <path d="M50 29h16" />
          <path d="M50 37h12" />
          <path d="M32 54h32" />
          <path d="M32 66h32" />
          <path d="M32 76h20" />
        </LineIcon>
      );
  }
}

export default function HeroEmblem({ variant }: { variant: EmblemVariant }) {
  return (
    <div aria-hidden="true" className="hero-emblem">
      {/* Offset ghost copy for depth — same glyph, lighter, shifted. */}
      <span className="hero-emblem-ghost">
        <Glyph variant={variant} />
      </span>
      <span className="hero-emblem-main">
        <Glyph variant={variant} />
      </span>
    </div>
  );
}
