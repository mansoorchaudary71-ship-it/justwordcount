/**
 * Text analysis: syllables, Flesch reading ease, keyword density
 * (documented, tested in analysis.test.ts).
 *
 * - Syllables are counted with the standard vowel-group heuristic: one
 *   syllable per group of vowels, minus a silent trailing "e", plus one
 *   back for a consonant + "le" ending ("table" = 2). It is an
 *   approximation — English has exceptions no rule catches — and the site
 *   says so where the score is shown.
 * - Flesch reading ease = 206.835 - 1.015 x (words / sentences)
 *   - 84.6 x (syllables / words). Higher is easier to read.
 * - Keyword density = a word's share of all words, as a percentage.
 *   Stopwords (the, and, of, ...) are excluded so the list shows the
 *   words the text is actually about.
 */

import { countSentences, countWords } from './count';

export function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (clean === '') return 0;
  if (clean.length <= 3) return 1;
  const groups = clean.match(/[aeiouy]+/g);
  let count = groups ? groups.length : 0;
  if (clean.endsWith('e')) count -= 1;
  if (
    clean.endsWith('le') &&
    clean.length > 2 &&
    !/[aeiouy]/.test(clean[clean.length - 3])
  ) {
    count += 1;
  }
  return Math.max(count, 1);
}

export function countSyllablesInText(text: string): number {
  const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
  return words.reduce((total, w) => total + countSyllables(w), 0);
}

/** Flesch reading-ease score, 0–100 (higher = easier). Null when the text
 *  is too short to score meaningfully (fewer than 10 words). */
export function fleschReadingEase(text: string): number | null {
  const words = countWords(text);
  if (words < 10) return null;
  const sentences = Math.max(countSentences(text), 1);
  const syllables = countSyllablesInText(text);
  const score =
    206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  return Math.round(Math.max(0, Math.min(100, score)) * 10) / 10;
}

export function fleschLabel(score: number): string {
  if (score >= 90) return 'Very easy';
  if (score >= 80) return 'Easy';
  if (score >= 70) return 'Fairly easy';
  if (score >= 60) return 'Standard';
  if (score >= 50) return 'Fairly difficult';
  if (score >= 30) return 'Difficult';
  return 'Very confusing';
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'when',
  'at', 'by', 'for', 'with', 'about', 'against', 'between', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'to', 'from',
  'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again',
  'further', 'once', 'here', 'there', 'all', 'any', 'both', 'each', 'few',
  'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only',
  'own', 'same', 'so', 'than', 'too', 'very', 'can', 'will', 'just',
  'should', 'now', 'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'would',
  'shall', 'could', 'may', 'might', 'must', 'i', 'me', 'my', 'we', 'our',
  'you', 'your', 'he', 'him', 'his', 'she', 'her', 'it', 'its', 'they',
  'them', 'their', 'this', 'that', 'these', 'those', 'as', 'of',
]);

export interface FrequencyEntry {
  word: string;
  count: number;
  /** Share of all words, in percent (one decimal). */
  share: number;
}

export interface WordFrequencyResult {
  entries: FrequencyEntry[];
  totalWords: number;
  uniqueWords: number;
}

/**
 * Full word-frequency list: every distinct word ranked by how often it
 * appears, most common first. Unlike keywordDensity (top 10 content
 * words only), this counts every word — including short words — and
 * returns the whole ranked list, so it answers "how often does this
 * word appear?" rather than "what is this text about?".
 * Stopwords are excluded by default; pass includeStopwords to count
 * them too. Tokenisation matches keywordDensity (lowercase, punctuation
 * stripped, apostrophes trimmed).
 */
export function wordFrequency(
  text: string,
  options?: { includeStopwords?: boolean; limit?: number },
): WordFrequencyResult {
  const totalWords = countWords(text);
  if (totalWords === 0) return { entries: [], totalWords: 0, uniqueWords: 0 };
  const includeStopwords = options?.includeStopwords ?? false;
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter((t) => t !== '');
  const counts = new Map<string, number>();
  for (const token of tokens) {
    const word = token.replace(/^'+|'+$/g, '');
    if (word === '') continue;
    if (!includeStopwords && STOPWORDS.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  const entries = [...counts.entries()]
    .map(([word, count]) => ({
      word,
      count,
      share: Math.round((count / totalWords) * 1000) / 10,
    }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word));
  const uniqueWords = entries.length;
  const limit = options?.limit ?? 25;
  return { entries: entries.slice(0, limit), totalWords, uniqueWords };
}

export interface KeywordEntry {
  word: string;
  count: number;
  /** Share of all words, in percent (one decimal). */
  density: number;
}

/** Top content words by frequency, stopwords excluded. Words shorter than
 *  3 letters are ignored unless they are numbers. */
export function keywordDensity(text: string, limit = 10): KeywordEntry[] {
  const totalWords = countWords(text);
  if (totalWords === 0) return [];
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, ' ')
    .split(/\s+/)
    .filter((t) => t !== '');
  const counts = new Map<string, number>();
  for (const token of tokens) {
    const word = token.replace(/^'+|'+$/g, '');
    if (word === '' || STOPWORDS.has(word)) continue;
    if (word.length < 3 && !/^\d+$/.test(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([word, count]) => ({
      word,
      count,
      density: Math.round((count / totalWords) * 1000) / 10,
    }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, limit);
}
