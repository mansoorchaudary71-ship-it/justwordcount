export type RouteId = 'home' | 'character-counter' | 'case-converter';

export interface PageMeta {
  route: RouteId;
  /** Path segment below the site root ('' for home). */
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
}

export const PAGES: Record<RouteId, PageMeta> = {
  home: {
    route: 'home',
    path: '',
    title: 'Word Counter — Count Words & Characters Free Online',
    description:
      'Free online word counter: count words, characters, sentences and paragraphs instantly as you type. Reading time, speaking time and character limits for X, LinkedIn and Instagram. No sign-up, nothing stored.',
    h1: 'Word Counter',
    intro:
      'Paste or type your text and get live word, character, sentence and paragraph counts — plus reading time, speaking time and character limits for X, LinkedIn and Instagram. Free, no sign-up, and your text never leaves your browser.',
  },
  'character-counter': {
    route: 'character-counter',
    path: 'character-counter/',
    title: 'Character Counter — Count Characters Online Free',
    description:
      'Free character counter: count characters with and without spaces instantly as you type. Check your text against X, LinkedIn, Instagram and meta limits. No sign-up, nothing stored.',
    h1: 'Character Counter',
    intro:
      'Count characters with and without spaces as you type — plus words, sentences and paragraphs. Check your text against the character limits for X, LinkedIn, Instagram bios and captions, and meta titles and descriptions. Free, no sign-up, nothing stored.',
  },
  'case-converter': {
    route: 'case-converter',
    path: 'case-converter/',
    title: 'Case Converter — Uppercase, Lowercase & Title Case Online Free',
    description:
      'Free case converter: change text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words in one click. No sign-up, nothing stored.',
    h1: 'Case Converter',
    intro:
      'Convert any text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words instantly. Paste your text, pick a case, copy the result. Free, no sign-up, nothing stored.',
  },
};

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    q: 'Is this word counter free?',
    a: 'Yes, completely free. There is no sign-up, no account and no usage limit. Every count is calculated instantly in your browser.',
  },
  {
    q: 'Is my text stored or sent anywhere?',
    a: 'No. Your text never leaves your device — all counting happens locally in your browser. Nothing is uploaded, saved or shared.',
  },
  {
    q: 'How are words counted?',
    a: 'A word is a run of characters separated by spaces. Hyphenated words count as one word ("well-known" is 1 word) and numbers count as words. Extra spaces, tabs and blank lines never inflate the count.',
  },
  {
    q: 'How is reading time calculated?',
    a: 'Reading time is your word count divided by 238 words per minute, the average adult reading speed. Speaking time uses 150 words per minute, the average speaking speed.',
  },
  {
    q: 'What are the platform character limits shown?',
    a: 'X (Twitter) posts allow 280 characters, LinkedIn posts 3,000, Instagram bios 150 and Instagram captions 2,200. Meta titles display best at about 60 characters and meta descriptions at about 160.',
  },
  {
    q: 'What is the difference between Title Case and Capitalized Words?',
    a: 'Title Case capitalises every word except small words such as "a", "an", "the", "and" and "of" (unless they are the first or last word). Capitalized Words capitalises the first letter of every word, with no exceptions.',
  },
];

export interface PlatformLimit {
  name: string;
  limit: number;
  note: string;
  approximate?: boolean;
}

export const PLATFORM_LIMITS: PlatformLimit[] = [
  { name: 'X (Twitter) post', limit: 280, note: 'per post' },
  { name: 'LinkedIn post', limit: 3000, note: 'per post' },
  { name: 'Instagram bio', limit: 150, note: 'per bio' },
  { name: 'Instagram caption', limit: 2200, note: 'per caption' },
  {
    name: 'Meta title',
    limit: 60,
    note: 'displays best up to ~60',
    approximate: true,
  },
  {
    name: 'Meta description',
    limit: 160,
    note: 'displays best up to ~160',
    approximate: true,
  },
];

export const SAMPLE_TEXT = `The quick brown fox jumps over the lazy dog. This sample text shows how the word counter works: type or paste anything and the counts update instantly.

You can check words, characters, sentences and paragraphs — plus reading time, speaking time and character limits for X, LinkedIn and Instagram. Try the Case Converter tab to change the case of this text.`;
