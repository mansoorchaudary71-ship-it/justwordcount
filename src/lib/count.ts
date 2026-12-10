/**
 * Word / character counting rules (documented, tested in count.test.ts).
 *
 * - A "word" is a run of non-whitespace characters. Hyphenated words count
 *   as ONE word ("well-known" = 1); numbers count as words ("2026" = 1).
 *   Multiple spaces, tabs and blank lines never inflate the count.
 * - Characters with spaces = every character in the text, including spaces,
 *   tabs and newlines (String.length).
 * - Characters without spaces = every character except whitespace.
 * - Sentences = groups ending in . ! or ?. Text with no terminator but with
 *   words counts as 1 sentence. Abbreviations ("Mr.") are NOT special-cased
 *   and count as sentence ends — this is the common behaviour of free
 *   counters and is stated on the site.
 * - Paragraphs = non-empty lines.
 * - Reading time uses 238 words per minute; speaking time 150 wpm.
 */

export interface TextStats {
  words: number;
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  /** Reading time in whole seconds (words / 238 wpm). */
  readingSeconds: number;
  /** Speaking time in whole seconds (words / 150 wpm). */
  speakingSeconds: number;
}

export const READING_WPM = 238;
export const SPEAKING_WPM = 150;

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed === '') return 0;
  return trimmed.split(/\s+/).length;
}

export function countCharactersWithSpaces(text: string): number {
  return text.length;
}

export function countCharactersWithoutSpaces(text: string): number {
  return text.replace(/\s/g, '').length;
}

export function countSentences(text: string): number {
  const trimmed = text.trim();
  if (trimmed === '') return 0;
  const terminators = trimmed.match(/[.!?]+["')\]]*/g);
  // No terminator at all: the whole text is one sentence.
  if (!terminators) return 1;
  // A trailing terminator closes the last sentence; a leading run of
  // terminators with no words before it (e.g. "...") is not a sentence.
  const segments = trimmed.split(/[.!?]+["')\]]*/);
  const nonEmpty = segments.filter((s) => s.trim() !== '').length;
  return Math.max(nonEmpty, 1);
}

export function countParagraphs(text: string): number {
  if (text.trim() === '') return 0;
  return text.split('\n').filter((line) => line.trim() !== '').length;
}

/**
 * Split text into its sentences, keeping each sentence's terminator.
 * Text with no terminator but with words is one sentence. Empty input
 * gives an empty list. Abbreviations ("Mr.") are NOT special-cased —
 * the same rule as countSentences.
 */
export function splitSentences(text: string): string[] {
  const trimmed = text.trim();
  if (trimmed === '') return [];
  const parts = trimmed.match(/[^.!?]+[.!?]+["')\]]*/g);
  if (!parts) return [trimmed];
  const sentences = parts.map((s) => s.trim()).filter((s) => s !== '');
  const consumed = parts.join('').length;
  const rest = trimmed.slice(consumed).trim();
  if (rest !== '') sentences.push(rest);
  return sentences;
}

export function getStats(text: string): TextStats {
  const words = countWords(text);
  return {
    words,
    charactersWithSpaces: countCharactersWithSpaces(text),
    charactersWithoutSpaces: countCharactersWithoutSpaces(text),
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    readingSeconds: Math.round((words / READING_WPM) * 60),
    speakingSeconds: Math.round((words / SPEAKING_WPM) * 60),
  };
}

/** "1 min 5 sec", "45 sec", or "0 sec" — never rounds up to a fake minute. */
export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return '0 sec';
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes === 0) return `${seconds} sec`;
  if (seconds === 0) return `${minutes} min`;
  return `${minutes} min ${seconds} sec`;
}

/**
 * Reading time in whole seconds for a word count at a given speed
 * (words per minute). Guards against zero/negative inputs — returns 0.
 * The site's standard average speed is READING_WPM (238).
 */
export function readingTimeSeconds(words: number, wpm: number): number {
  if (!Number.isFinite(words) || !Number.isFinite(wpm)) return 0;
  if (words <= 0 || wpm <= 0) return 0;
  return Math.round((words / wpm) * 60);
}

/* ------------------------------------------------------------------ */
/* Case conversion                                                     */
/* ------------------------------------------------------------------ */

export type CaseMode =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'capitalized';

const SMALL_WORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'but',
  'or',
  'for',
  'nor',
  'on',
  'at',
  'to',
  'by',
  'in',
  'of',
  'with',
  'from',
  'as',
]);

function capitalise(word: string): string {
  if (word === '') return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

/**
 * Title Case: every word capitalised except small words (a, an, the, and,
 * but, or, for, nor, on, at, to, by, in, of, with, from, as) — unless the
 * small word is the first or last word.
 */
export function toTitleCase(text: string): string {
  const lowered = text.toLowerCase();
  // Split keeping whitespace so spacing is preserved exactly.
  const tokens = lowered.split(/(\s+)/);
  const wordCount = tokens.filter((t) => t.trim() !== '').length;
  let wordIndex = -1;
  return tokens
    .map((token) => {
      if (token.trim() === '') return token;
      wordIndex += 1;
      const isFirst = wordIndex === 0;
      const isLast = wordIndex === wordCount - 1;
      if (!isFirst && !isLast && SMALL_WORDS.has(token)) return token;
      return capitalise(token);
    })
    .join('');
}

/** Capitalised Words: the first letter of EVERY word is capitalised. */
export function toCapitalizedWords(text: string): string {
  return text
    .toLowerCase()
    .split(/(\s+)/)
    .map((token) => (token.trim() === '' ? token : capitalise(token)))
    .join('');
}

/**
 * Sentence case: everything lowercased, then the first letter of the text
 * and the first letter after each . ! or ? is capitalised.
 */
export function toSentenceCase(text: string): string {
  const lowered = text.toLowerCase();
  return lowered.replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, (m) =>
    m.toUpperCase(),
  );
}

export function convertCase(text: string, mode: CaseMode): string {
  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      return toTitleCase(text);
    case 'sentence':
      return toSentenceCase(text);
    case 'capitalized':
      return toCapitalizedWords(text);
  }
}
