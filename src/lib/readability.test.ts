import test from 'node:test';
import assert from 'node:assert/strict';
import {
  colemanLiau,
  countComplexWords,
  countLetters,
  fleschKincaidGrade,
  gradeLabel,
  gunningFog,
  readabilityScores,
  smogIndex,
} from './readability.ts';

/**
 * Expected values below are hand-computed from the published formulas
 * (see readability.ts header for the references). Counts are the
 * implementation's own counts — syllables use the vowel-group heuristic
 * in analysis.ts, so where the heuristic differs from true pronunciation
 * it is noted in the comment and the expected value follows the heuristic.
 *
 * Text A: "The quick brown fox jumps over the lazy dog near the river."
 *   12 words, 1 sentence, 15 syllables, 47 letters, 0 complex words.
 *   FK:  0.39x12 + 11.8x(15/12) - 15.59 = 4.68 + 14.75 - 15.59 = 3.84 -> 3.8
 *   Fog: 0.4x(12 + 0) = 4.8
 *   SMOG: 1.0430xsqrt(0) + 3.1291 = 3.1
 *   CLI: L=47/12x100=391.7, S=1/12x100=8.3;
 *        0.0588x391.7 - 0.296x8.3 - 15.8 = 23.03 - 2.47 - 15.8 = 4.76 -> 4.8
 *   Flesch ease: 206.835 - 1.015x12 - 84.6x(15/12) = 88.9 (see analysis.test.ts)
 */
const TEXT_A =
  'The quick brown fox jumps over the lazy dog near the river.';

/**
 * Text B: "The cat sat on the mat and watched the birds in the garden.
 * It was a warm afternoon and the sun shone brightly through the window."
 *   26 words, 2 sentences, 32 syllables, 103 letters, 1 complex word
 *   ("afternoon"; "watched", "garden", "brightly", "window" are 2 syllables).
 *   FK:  0.39x13 + 11.8x(32/26) - 15.59 = 5.07 + 14.523 - 15.59 = 4.00 -> 4.0
 *   Fog: 0.4x(13 + 100x1/26) = 0.4x16.846 = 6.74 -> 6.7
 *   SMOG: 1.0430xsqrt(1x30/2) + 3.1291 = 1.0430x3.873 + 3.1291 = 7.17 -> 7.2
 *   CLI: L=103/26x100=396.2, S=2/26x100=7.7;
 *        0.0588x396.2 - 0.296x7.7 - 15.8 = 23.29 - 2.28 - 15.8 = 5.22 -> 5.2
 *   Flesch ease: 206.835 - 1.015x13 - 84.6x(32/26) = 89.52 -> 89.5
 */
const TEXT_B =
  'The cat sat on the mat and watched the birds in the garden. ' +
  'It was a warm afternoon and the sun shone brightly through the window.';

/**
 * Text C (dense): "The government announced comprehensive legislation to
 * address environmental contamination in metropolitan areas. Officials
 * believe the initiative will significantly improve public health outcomes
 * for communities throughout the region."
 *   27 words, 2 sentences, 206 letters.
 *   Syllables by the heuristic: 70 (sentence 1: 36, sentence 2: 34).
 *   Note the heuristic overcounts one word vs true pronunciation:
 *   "outcomes" scores 3 (true 2); "areas" scores 2, which is correct —
 *   so "areas" is not a complex word either.
 *   Complex words (Gunning's exclusions applied): 10 — government,
 *   comprehensive, legislation, environmental, contamination, metropolitan,
 *   Officials, initiative, significantly, communities. Excluded:
 *   "announced" and "outcomes" (3 syllables only via the -ed / -es ending).
 *   FK:  0.39x13.5 + 11.8x(70/27) - 15.59 = 5.265 + 30.593 - 15.59 = 20.27 -> 20.3
 *   Fog: 0.4x(13.5 + 100x10/27) = 0.4x50.537 = 20.21 -> 20.2
 *   SMOG: 1.0430xsqrt(10x30/2) + 3.1291 = 1.0430x12.247 + 3.1291 = 15.90 -> 15.9
 *   CLI: L=206/27x100=763.0, S=2/27x100=7.4;
 *        0.0588x763.0 - 0.296x7.4 - 15.8 = 44.86 - 2.19 - 15.8 = 26.87 -> 26.9
 *   Flesch ease: negative, clamped to 0.
 */
const TEXT_C =
  'The government announced comprehensive legislation to address ' +
  'environmental contamination in metropolitan areas. Officials believe ' +
  'the initiative will significantly improve public health outcomes for ' +
  'communities throughout the region.';

test('pure FK formula matches a published worked example', () => {
  // Multishift worked example: ASL 12.25, ASW 1.4286 -> grade ≈ 6.0.
  // 49 words / 4 sentences = 12.25; 70 syllables / 49 words = 1.4286.
  assert.equal(fleschKincaidGrade(49, 4, 70), 6.0);
});

test('pure Fog formula matches a published worked example', () => {
  // Arteon Tools worked example: 18 words, 2 sentences, 5 complex words
  // -> 0.4 x (9 + 27.8) = 14.7.
  assert.equal(gunningFog(18, 2, 5), 14.7);
});

test('pure SMOG formula on canonical inputs', () => {
  assert.equal(smogIndex(0, 1), 3.1);
  // 11 polysyllables in 2 sentences: 1.0430 x sqrt(165) + 3.1291 = 16.5.
  assert.equal(smogIndex(11, 2), 16.5);
  // 30 polysyllables in 30 sentences: 1.0430 x sqrt(30) + 3.1291 = 8.8.
  assert.equal(smogIndex(30, 30), 8.8);
});

test('pure Coleman-Liau matches two published worked examples', () => {
  // Wikipedia's abstract: 639 letters, 119 words, 5 sentences -> 14.5.
  assert.equal(colemanLiau(639, 119, 5), 14.5);
  // wordcounttool.com's guide: 86 letters, 14 words, 3 sentences -> ~14.
  assert.equal(colemanLiau(86, 14, 3), 14.0);
});

test('readability scores for the simple fox sentence (Text A)', () => {
  const r = readabilityScores(TEXT_A);
  assert.equal(r.words, 12);
  assert.equal(r.sentences, 1);
  assert.equal(r.syllables, 15);
  assert.equal(r.letters, 47);
  assert.equal(r.complexWords, 0);
  assert.equal(r.flesch, 88.9);
  assert.equal(r.fleschKincaid, 3.8);
  assert.equal(r.fog, 4.8);
  assert.equal(r.smog, 3.1);
  assert.equal(r.colemanLiau, 4.8);
  assert.equal(r.smogEstimated, true);
});

test('readability scores for the cat passage (Text B)', () => {
  const r = readabilityScores(TEXT_B);
  assert.equal(r.words, 26);
  assert.equal(r.sentences, 2);
  assert.equal(r.syllables, 32);
  assert.equal(r.letters, 103);
  assert.equal(r.complexWords, 1);
  assert.equal(r.flesch, 89.5);
  assert.equal(r.fleschKincaid, 4.0);
  assert.equal(r.fog, 6.7);
  assert.equal(r.smog, 7.2);
  assert.equal(r.colemanLiau, 5.2);
  assert.equal(r.smogEstimated, true);
});

test('readability scores for the dense passage (Text C)', () => {
  const r = readabilityScores(TEXT_C);
  assert.equal(r.words, 27);
  assert.equal(r.sentences, 2);
  assert.equal(r.syllables, 70);
  assert.equal(r.letters, 206);
  assert.equal(r.complexWords, 10);
  assert.equal(r.flesch, 0);
  assert.equal(r.fleschKincaid, 20.3);
  assert.equal(r.fog, 20.2);
  assert.equal(r.smog, 15.9);
  assert.equal(r.colemanLiau, 26.9);
});

test('readability scores are null for very short text', () => {
  for (const t of ['', 'Hello world']) {
    const r = readabilityScores(t);
    assert.equal(r.flesch, null);
    assert.equal(r.fleschKincaid, null);
    assert.equal(r.fog, null);
    assert.equal(r.smog, null);
    assert.equal(r.colemanLiau, null);
  }
});

test('complex words exclude proper nouns', () => {
  // "Baltimore" is capitalised mid-sentence: excluded. "beautiful" and
  // "architecture" count. "city" does not.
  assert.equal(
    countComplexWords('The city of Baltimore has beautiful architecture.'),
    2,
  );
  // The same word at the start of a sentence counts — it may just be an
  // ordinary capitalised word.
  assert.equal(countComplexWords('Baltimore is a beautiful city.'), 2);
});

test('complex words exclude words made 3-syllable only by a suffix', () => {
  // "created" reaches 3 syllables only via -ed; "complicated" counts.
  assert.equal(countComplexWords('He created complicated machines.'), 1);
  // "announced" reaches 3 only via -ed; "government" and
  // "comprehensive" count.
  assert.equal(
    countComplexWords('The government announced comprehensive rules.'),
    2,
  );
  // "outcomes" reaches 3 only via -es; "significantly" counts.
  assert.equal(
    countComplexWords('Outcomes improved significantly today.'),
    1,
  );
});

test('letter counting ignores digits and punctuation', () => {
  assert.equal(countLetters('Hello, World! 123'), 10);
  assert.equal(countLetters(''), 0);
});

test('grade labels cover the scale', () => {
  assert.equal(gradeLabel(0), 'Below grade 1');
  assert.equal(gradeLabel(3), 'Grade 3 · elementary school (about age 8–9)');
  assert.equal(
    gradeLabel(8),
    'Grade 8 · middle school (about age 13–14)',
  );
  assert.equal(
    gradeLabel(11),
    'Grade 11 · high school (about age 16–17)',
  );
  assert.equal(gradeLabel(14), 'Grade 14 · college');
  assert.equal(gradeLabel(18), 'Grade 18 · postgraduate');
});
