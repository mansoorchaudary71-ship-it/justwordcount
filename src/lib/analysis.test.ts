import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countSyllables,
  fleschReadingEase,
  fleschLabel,
  keywordDensity,
} from './analysis.ts';

test('syllable counting on plain words', () => {
  assert.equal(countSyllables('world'), 1);
  assert.equal(countSyllables('hello'), 2);
  assert.equal(countSyllables('beautiful'), 3);
  assert.equal(countSyllables('syllable'), 3);
  assert.equal(countSyllables('table'), 2);
  assert.equal(countSyllables('the'), 1);
  assert.equal(countSyllables('reading'), 2);
  assert.equal(countSyllables('complicated'), 4);
  assert.equal(countSyllables('2026'), 0);
  assert.equal(countSyllables(''), 0);
});

test('Flesch score of a simple passage is easy to read', () => {
  const score = fleschReadingEase(
    'The quick brown fox jumps over the lazy dog near the river.',
  );
  assert.equal(score, 88.9);
  assert.equal(fleschLabel(score as number), 'Easy');
});

test('Flesch returns null for very short text', () => {
  assert.equal(fleschReadingEase(''), null);
  assert.equal(fleschReadingEase('Hello world'), null);
});

test('Flesch labels cover the scale', () => {
  assert.equal(fleschLabel(95), 'Very easy');
  assert.equal(fleschLabel(85), 'Easy');
  assert.equal(fleschLabel(75), 'Fairly easy');
  assert.equal(fleschLabel(65), 'Standard');
  assert.equal(fleschLabel(55), 'Fairly difficult');
  assert.equal(fleschLabel(40), 'Difficult');
  assert.equal(fleschLabel(10), 'Very confusing');
});

test('keyword density excludes stopwords and ranks by count', () => {
  const top = keywordDensity('The cat sat on the mat. The cat slept.');
  assert.equal(top[0].word, 'cat');
  assert.equal(top[0].count, 2);
  // 9 words total: cat appears 2 times = 22.2% of all words.
  assert.equal(top[0].density, 22.2);
  assert.ok(!top.some((e) => e.word === 'the'));
});

test('keyword density is empty for empty text', () => {
  assert.deepEqual(keywordDensity(''), []);
  assert.deepEqual(keywordDensity('the and of'), []);
});
