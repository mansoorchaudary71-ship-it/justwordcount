import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORDS_PER_PAGE_DOUBLE,
  WORDS_PER_PAGE_SINGLE,
  wordsToPages,
  pagesToWords,
  formatPages,
} from './convert.ts';

test('standard words-per-page figures', () => {
  assert.equal(WORDS_PER_PAGE_DOUBLE, 250);
  assert.equal(WORDS_PER_PAGE_SINGLE, 500);
});

test('1000 words is 4 double-spaced pages and 2 single-spaced pages', () => {
  assert.equal(wordsToPages(1000, WORDS_PER_PAGE_DOUBLE), 4);
  assert.equal(wordsToPages(1000, WORDS_PER_PAGE_SINGLE), 2);
  assert.equal(wordsToPages(2000, WORDS_PER_PAGE_DOUBLE), 8);
  assert.equal(wordsToPages(500, WORDS_PER_PAGE_SINGLE), 1);
});

test('fractional pages and reverse conversion', () => {
  assert.equal(wordsToPages(300, WORDS_PER_PAGE_DOUBLE), 1.2);
  assert.equal(pagesToWords(4, WORDS_PER_PAGE_DOUBLE), 1000);
  assert.equal(pagesToWords(2, WORDS_PER_PAGE_SINGLE), 1000);
  assert.equal(pagesToWords(0.5, WORDS_PER_PAGE_DOUBLE), 125);
});

test('zero or negative input is 0', () => {
  assert.equal(wordsToPages(0, 250), 0);
  assert.equal(wordsToPages(100, 0), 0);
  assert.equal(pagesToWords(0, 250), 0);
  assert.equal(pagesToWords(3, 0), 0);
});

test('formatPages labels whole and fractional pages', () => {
  assert.equal(formatPages(1), '1 page');
  assert.equal(formatPages(4), '4 pages');
  assert.equal(formatPages(1.2), '1.2 pages');
  assert.equal(formatPages(0), '0 pages');
});
