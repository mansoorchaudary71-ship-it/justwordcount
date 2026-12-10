/**
 * Readability scores: Flesch–Kincaid Grade Level, Gunning Fog Index, SMOG
 * Index and Coleman–Liau Index, alongside the existing Flesch Reading Ease
 * (see analysis.ts). Every formula is the published one — verified against
 * Wikipedia and the PMC formula tables in December 2026 — and tested in
 * readability.test.ts against published worked examples and hand-computed
 * texts.
 *
 * Formulas (ASL = average words per sentence, ASW = average syllables per
 * word):
 * - Flesch–Kincaid Grade: 0.39 x ASL + 11.8 x ASW - 15.59
 *   (Kincaid et al., 1975, for the US Navy). Output is a US school grade:
 *   8.0 means readable by an average eighth-grader.
 * - Gunning Fog: 0.4 x (ASL + 100 x complexWords / words)
 *   (Robert Gunning, 1952). A "complex" word has 3+ syllables, excluding
 *   proper nouns, compound words, and words made 3-syllable only by an
 *   -ed, -es or -ing suffix ("created", "trespasses"). Below 8 is very
 *   easy, 8–12 is plain English, above 17 is graduate level.
 * - SMOG: 1.0430 x sqrt(polysyllables x 30 / sentences) + 3.1291
 *   (G. Harry McLaughlin, 1969). Counts words of 3+ syllables ("polysyllables").
 *   It estimates the grade needed for FULL comprehension, so it usually runs
 *   a grade or two higher than the others — and it was normed on 30-sentence
 *   samples, so for shorter texts the score is an estimate (flagged by
 *   `smogEstimated`).
 * - Coleman–Liau: 0.0588 x L - 0.296 x S - 15.8, where L is the average
 *   number of letters per 100 words and S the average number of sentences
 *   per 100 words (Coleman & Liau, 1975). It counts letters, not syllables,
 *   so it never has to guess how a word is pronounced.
 *
 * Honest limits (stated on the site where the scores are shown):
 * - Syllables are counted with the vowel-group heuristic in analysis.ts —
 *   an approximation. Unusual words ("outcomes" scores 3, truly 2) can be
 *   miscounted by a syllable, which can shift a grade-level score by a
 *   grade or two.
 * - Compound words ("bookkeeper", "sunflower") cannot be detected by a
 *   counter, so Gunning's compound exclusion is NOT applied; that can push
 *   Fog and SMOG slightly high on text full of compounds.
 * - All four grade scores return null for texts under 10 words, the same
 *   threshold as Flesch Reading Ease.
 */

import { countSentences, countWords, splitSentences } from './count';
import {
  countSyllables,
  countSyllablesInText,
  fleschReadingEase,
} from './analysis';

/** Texts shorter than this many words get no readability score. */
export const MIN_READABILITY_WORDS = 10;

/** One decimal place, like the existing Flesch score. */
export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/* ------------------------------------------------------------------ */
/* Pure formulas (counts in, score out) — tested against published    */
/* worked examples in readability.test.ts.                             */
/* ------------------------------------------------------------------ */

/** Flesch–Kincaid Grade Level from average words/sentence and average
 *  syllables/word. */
export function fleschKincaidGrade(
  words: number,
  sentences: number,
  syllables: number,
): number {
  if (words <= 0 || sentences <= 0) return 0;
  return round1(
    0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59,
  );
}

/** Gunning Fog Index from word/sentence counts and the complex-word count. */
export function gunningFog(
  words: number,
  sentences: number,
  complexWords: number,
): number {
  if (words <= 0 || sentences <= 0) return 0;
  return round1(
    0.4 * (words / sentences + 100 * (complexWords / words)),
  );
}

/** SMOG Index from the polysyllable count and the sentence count. */
export function smogIndex(polysyllables: number, sentences: number): number {
  if (sentences <= 0) return 0;
  return round1(
    1.043 * Math.sqrt(polysyllables * (30 / sentences)) + 3.1291,
  );
}

/** Coleman–Liau Index from the letter, word and sentence counts. */
export function colemanLiau(
  letters: number,
  words: number,
  sentences: number,
): number {
  if (words <= 0) return 0;
  const l = (letters / words) * 100;
  const s = (sentences / words) * 100;
  return round1(0.0588 * l - 0.296 * s - 15.8);
}

/* ------------------------------------------------------------------ */
/* Counting helpers                                                    */
/* ------------------------------------------------------------------ */

/** Letters A–Z only (digits and punctuation do not count). */
export function countLetters(text: string): number {
  return (text.match(/[a-z]/gi) ?? []).length;
}

/**
 * Words of 3+ syllables ("complex" words for Gunning Fog, "polysyllables"
 * for SMOG), with Gunning's exclusions applied as far as a counter can:
 * - Proper nouns: a capitalised word that does NOT start a sentence
 *   ("Baltimore", "Microsoft") is skipped. A capitalised word at the
 *   start of a sentence counts — it may just be an ordinary word.
 * - Suffix words: a word that reaches 3 syllables only because of an
 *   -ed, -es or -ing ending ("created", "announced", "outcomes") is
 *   skipped — the ending itself is not counted as a syllable.
 * - Compound words ("bookkeeper") are NOT excluded: a counter cannot tell
 *   a compound from an ordinary long word, so Fog/SMOG can read slightly
 *   high on compound-heavy text. This is stated on the site.
 */
export function countComplexWords(text: string): number {
  const sentences = splitSentences(text);
  let complex = 0;
  for (const sentence of sentences) {
    const tokens = sentence.split(/\s+/).filter((t) => t !== '');
    tokens.forEach((raw, index) => {
      const word = raw.replace(/^[^a-zA-Z']+|[^a-zA-Z']+$/g, '');
      if (word === '') return;
      const syllables = countSyllables(word);
      if (syllables < 3) return;
      // Proper noun: capitalised and not the first word of its sentence.
      if (index > 0 && /^[A-Z]/.test(word)) return;
      // Suffix word: strip -ed / -es / -ing; if the stem has fewer than
      // 3 syllables the word only reached 3 via the ending.
      const lower = word.toLowerCase();
      for (const suffix of ['ing', 'ed', 'es']) {
        if (lower.endsWith(suffix) && lower.length > suffix.length + 1) {
          const stem = lower.slice(0, -suffix.length);
          if (countSyllables(stem) < 3) return;
          break;
        }
      }
      complex += 1;
    });
  }
  return complex;
}

/**
 * Plain-language label for a US grade-level score.
 * Grade g is readable by a typical student of about age g+5 to g+6.
 */
export function gradeLabel(grade: number): string {
  const g = Math.round(grade);
  if (g <= 0) return 'Below grade 1';
  if (g <= 5) return `Grade ${g} · elementary school (about age ${g + 5}–${g + 6})`;
  if (g <= 8) return `Grade ${g} · middle school (about age ${g + 5}–${g + 6})`;
  if (g <= 12) return `Grade ${g} · high school (about age ${g + 5}–${g + 6})`;
  if (g <= 16) return `Grade ${g} · college`;
  return `Grade ${g} · postgraduate`;
}

/* ------------------------------------------------------------------ */
/* Whole-text scoring                                                  */
/* ------------------------------------------------------------------ */

export interface ReadabilityScores {
  words: number;
  sentences: number;
  syllables: number;
  letters: number;
  /** Complex words (3+ syllables, Gunning's exclusions applied). */
  complexWords: number;
  /** Flesch Reading Ease, 0–100 (higher = easier). Null under 10 words. */
  flesch: number | null;
  fleschKincaid: number | null;
  fog: number | null;
  smog: number | null;
  colemanLiau: number | null;
  /** True when the text has fewer than 30 sentences: SMOG was normed on
   *  30-sentence samples, so the score is an estimate. */
  smogEstimated: boolean;
}

/** All five readability scores for a text, or nulls when it is too short
 *  to score meaningfully (fewer than 10 words). */
export function readabilityScores(text: string): ReadabilityScores {
  const words = countWords(text);
  const sentences = Math.max(countSentences(text), 1);
  const syllables = countSyllablesInText(text);
  const letters = countLetters(text);
  const complexWords = countComplexWords(text);
  const tooShort = words < MIN_READABILITY_WORDS;
  return {
    words,
    sentences,
    syllables,
    letters,
    complexWords,
    flesch: null,
    fleschKincaid: null,
    fog: null,
    smog: null,
    colemanLiau: null,
    smogEstimated: sentences < 30,
    ...(tooShort
      ? {}
      : {
          flesch: fleschReadingEase(text),
          fleschKincaid: fleschKincaidGrade(words, sentences, syllables),
          fog: gunningFog(words, sentences, complexWords),
          smog: smogIndex(complexWords, sentences),
          colemanLiau: colemanLiau(letters, words, sentences),
        }),
  };
}
