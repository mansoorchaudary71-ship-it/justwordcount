/**
 * Words <-> pages conversion (documented, tested in convert.test.ts).
 *
 * The standard rule of thumb for a printed page is:
 * - 250 words per DOUBLE-spaced page
 * - 500 words per SINGLE-spaced page
 * assuming 12pt Times New Roman, 1-inch margins, on letter/A4 paper.
 * These are the figures most writing guides publish; they are conventions,
 * not measurements — font, font size and margins all change the real
 * number, which is why the converter lets the reader change the
 * words-per-page figure instead of hard-coding one magic number.
 */

export const WORDS_PER_PAGE_DOUBLE = 250;
export const WORDS_PER_PAGE_SINGLE = 500;

export function wordsToPages(words: number, wordsPerPage: number): number {
  if (words <= 0 || wordsPerPage <= 0) return 0;
  return words / wordsPerPage;
}

export function pagesToWords(pages: number, wordsPerPage: number): number {
  if (pages <= 0 || wordsPerPage <= 0) return 0;
  return pages * wordsPerPage;
}

/** "4 pages", "1.5 pages" — one decimal only when it is not a whole page. */
export function formatPages(pages: number): string {
  if (pages <= 0) return '0 pages';
  const rounded = Math.round(pages * 10) / 10;
  const label = rounded === 1 ? 'page' : 'pages';
  return `${rounded.toLocaleString()} ${label}`;
}
