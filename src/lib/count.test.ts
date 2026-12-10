import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countWords,
  countCharactersWithSpaces,
  countCharactersWithoutSpaces,
  countSentences,
  countParagraphs,
  splitSentences,
  getStats,
  formatDuration,
  readingTimeSeconds,
  toTitleCase,
  toCapitalizedWords,
  toSentenceCase,
  convertCase,
} from './count.ts';

test('empty input is 0 everywhere', () => {
  const s = getStats('');
  assert.equal(s.words, 0);
  assert.equal(s.charactersWithSpaces, 0);
  assert.equal(s.charactersWithoutSpaces, 0);
  assert.equal(s.sentences, 0);
  assert.equal(s.paragraphs, 0);
  assert.equal(s.readingSeconds, 0);
  assert.equal(s.speakingSeconds, 0);
});

test('whitespace-only input is 0 everywhere', () => {
  assert.equal(getStats('   \n\t  \n').words, 0);
  assert.equal(getStats('   \n\t  \n').sentences, 0);
  assert.equal(getStats('   \n\t  \n').paragraphs, 0);
});

test('"Hello world" counts', () => {
  const s = getStats('Hello world');
  assert.equal(s.words, 2);
  assert.equal(s.charactersWithSpaces, 11);
  assert.equal(s.charactersWithoutSpaces, 10);
  assert.equal(s.sentences, 1);
  assert.equal(s.paragraphs, 1);
});

test('multiple spaces, tabs and newlines do not inflate the word count', () => {
  assert.equal(countWords('Hello    world'), 2);
  assert.equal(countWords('Hello\tworld\n\nworld'), 3);
  assert.equal(countWords('  Hello world  '), 2);
});

test('hyphenated words count as one; numbers count as words', () => {
  assert.equal(countWords('well-known fact'), 2);
  assert.equal(countWords('In 2026 there were 3 winners'), 6);
  assert.equal(countWords('state-of-the-art'), 1);
});

test('characters without spaces strips all whitespace', () => {
  assert.equal(countCharactersWithoutSpaces('a b\tc\nd'), 4);
  assert.equal(countCharactersWithSpaces('a b\tc\nd'), 7);
});

test('sentences: terminators and unterminated text', () => {
  assert.equal(countSentences('One. Two! Three?'), 3);
  assert.equal(countSentences('No terminator here'), 1);
  assert.equal(countSentences('Hello world.'), 1);
  assert.equal(countSentences('Wait... really?! Yes.'), 3);
});

test('paragraphs are non-empty lines', () => {
  assert.equal(countParagraphs('First line\nSecond line'), 2);
  assert.equal(countParagraphs('First\n\nSecond\n\n\nThird'), 3);
  assert.equal(countParagraphs('Only one'), 1);
});

test('reading and speaking time', () => {
  // 238 words = 60 seconds reading, 150 words = 60 seconds speaking.
  const words238 = Array(238).fill('word').join(' ');
  assert.equal(getStats(words238).readingSeconds, 60);
  const words150 = Array(150).fill('word').join(' ');
  assert.equal(getStats(words150).speakingSeconds, 60);
  assert.equal(formatDuration(0), '0 sec');
  assert.equal(formatDuration(45), '45 sec');
  assert.equal(formatDuration(60), '1 min');
  assert.equal(formatDuration(65), '1 min 5 sec');
  assert.equal(formatDuration(600), '10 min');
});

test('case conversion', () => {
  assert.equal(convertCase('hello world', 'upper'), 'HELLO WORLD');
  assert.equal(convertCase('Hello World', 'lower'), 'hello world');
  assert.equal(
    toTitleCase('the lord of the rings'),
    'The Lord of the Rings',
  );
  assert.equal(toTitleCase('a tale of two cities'), 'A Tale of Two Cities');
  assert.equal(
    toCapitalizedWords('the lord of the rings'),
    'The Lord Of The Rings',
  );
  assert.equal(
    toSentenceCase('hello world. how ARE you? fine!'),
    'Hello world. How are you? Fine!',
  );
  assert.equal(convertCase('', 'title'), '');
});

test('reading time at any speed', () => {
  assert.equal(readingTimeSeconds(238, 238), 60);
  assert.equal(readingTimeSeconds(150, 150), 60);
  assert.equal(readingTimeSeconds(1000, 238), 252);
  assert.equal(readingTimeSeconds(0, 238), 0);
  assert.equal(readingTimeSeconds(100, 0), 0);
  assert.equal(readingTimeSeconds(100, -5), 0);
});

test('splitSentences splits and keeps terminators', () => {
  assert.deepEqual(splitSentences('Hello world. How are you? Fine'), [
    'Hello world.',
    'How are you?',
    'Fine',
  ]);
  assert.deepEqual(splitSentences('One sentence'), ['One sentence']);
  assert.deepEqual(splitSentences(''), []);
  assert.deepEqual(splitSentences('   '), []);
  assert.deepEqual(splitSentences('First. Second! Third?'), [
    'First.',
    'Second!',
    'Third?',
  ]);
});
