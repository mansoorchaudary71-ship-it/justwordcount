export type RouteId =
  | 'home'
  | 'character-counter'
  | 'case-converter'
  | 'about'
  | 'privacy'
  | 'contact'
  | 'terms'
  | 'guide-essay-word-count'
  | 'guide-character-limits'
  | 'guide-words-per-page'
  | 'guide-novel-word-count'
  | 'guide-write-1000-words'
  | 'tool-words-to-pages'
  | 'tool-sentence-counter';

export interface PageMeta {
  route: RouteId;
  /** Path segment below the site root ('' for home). */
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
}

export const CONTACT_EMAIL = 'support@justwordcount.com';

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
  about: {
    route: 'about',
    path: 'about/',
    title: 'About JustWordCount — Free Word Counter, No Sign-Up',
    description:
      'JustWordCount is a free, client-side word counter, character counter and case converter. No account, no uploads — your text never leaves your browser.',
    h1: 'About JustWordCount',
    intro:
      'JustWordCount is a free set of writing tools — a word counter, a character counter and a case converter — built to be fast, private and free forever. No account, no uploads, no tracking.',
  },
  privacy: {
    route: 'privacy',
    path: 'privacy-policy/',
    title: 'Privacy Policy — JustWordCount (No Tracking, No Storage)',
    description:
      'JustWordCount privacy policy: your text never leaves your browser, no accounts, no cookies set by the tool, no analytics by default. Read the short, plain policy.',
    h1: 'Privacy Policy',
    intro:
      'Short version: we do not collect your text. Counting happens in your browser, nothing you type is uploaded, stored or shared. The full policy is below.',
  },
  contact: {
    route: 'contact',
    path: 'contact/',
    title: 'Contact JustWordCount — support@justwordcount.com',
    description:
      'Contact JustWordCount: report a bug, suggest a feature or ask a question. Email support@justwordcount.com or use the form — it opens your own email app.',
    h1: 'Contact Us',
    intro:
      'Found a bug, want a feature, or just have a question? Email us at support@justwordcount.com — or fill in the form below and it will open your own email app with the message ready to send.',
  },
  terms: {
    route: 'terms',
    path: 'terms/',
    title: 'Terms of Service — JustWordCount',
    description:
      'JustWordCount terms of service: a free client-side tool, provided as-is, no account required. Read the short, plain terms.',
    h1: 'Terms of Service',
    intro:
      'Plain-language terms for a free tool. JustWordCount is provided as-is, with no account and no cost — the terms below say what you can expect from us and what we expect from you.',
  },
  'guide-essay-word-count': {
    route: 'guide-essay-word-count',
    path: 'essay-word-count/',
    title: 'How to Count Words for an Essay (Word Count Guide)',
    description:
      'How to count words for an essay: typical word counts for short, standard and long essays, what counts as a word, IELTS minimums, and how to hit your target with a free word counter.',
    h1: 'How to Count Words for an Essay',
    intro:
      'Essays live or die by their word count — too short and the argument is thin, too long and marks can be lost. This guide covers typical word counts, what actually counts as a word, the IELTS minimums, and how to check your essay with the free counter above.',
  },
  'guide-character-limits': {
    route: 'guide-character-limits',
    path: 'character-limits/',
    title: 'Character Limits for X, LinkedIn, Instagram, YouTube & More',
    description:
      'Character limits for X (280), LinkedIn (3,000), Instagram bio (150) and caption (2,200), YouTube, TikTok, Facebook and meta titles/descriptions — with a free live checker.',
    h1: 'Character Limits for X, LinkedIn, Instagram & More',
    intro:
      'Every platform cuts you off at a different length. This guide lists the character limits for X, LinkedIn, Instagram, Facebook, YouTube, TikTok and Google meta tags — and the live checker below tells you where your text stands, as you type.',
  },
  'guide-words-per-page': {
    route: 'guide-words-per-page',
    path: 'how-many-words-per-page/',
    title: 'How Many Words Per Page? Words to Pages Converter',
    description:
      'How many words per page? About 250 words per double-spaced page and 500 per single-spaced page (12pt Times New Roman, 1-inch margins). Use the live converter to turn any word count into pages.',
    h1: 'How Many Words Per Page?',
    intro:
      'The short answer: about 250 words fill one double-spaced page, and about 500 fill one single-spaced page — with 12pt Times New Roman and 1-inch margins. Use the live converter below for your exact count, then read on for the tables and what changes the number.',
  },
  'guide-novel-word-count': {
    route: 'guide-novel-word-count',
    path: 'how-many-words-in-a-novel/',
    title: 'How Many Words in a Novel? Short Story & Book Counts',
    description:
      'How many words in a novel? Most novels run 70,000–120,000 words, a novella 20,000–50,000, a short story 1,000–7,500 and a paragraph 100–200. Typical ranges by genre, with the caveats that matter.',
    h1: 'How Many Words in a Novel?',
    intro:
      'Most novels run 70,000–120,000 words, but the right length depends on the kind of book — a young-adult novel is not a fantasy epic. This guide gives the typical ranges publishers and writing guides use, for novels, novellas, short stories, paragraphs and books in general.',
  },
  'guide-write-1000-words': {
    route: 'guide-write-1000-words',
    path: 'how-long-to-write-1000-words/',
    title: 'How Long Does It Take to Write 1000 Words?',
    description:
      'How long to write 1,000 words? Roughly 30 minutes to 2 hours for most writers, depending on the task. See the time by task, what slows writers down, and a live calculator for any word count.',
    h1: 'How Long Does It Take to Write 1000 Words?',
    intro:
      'For most writers, 1,000 words takes roughly 30 minutes to 2 hours — typing it out is the fast part; thinking, researching and revising are what take the time. This guide breaks it down by task, explains what slows writing down, and has a live calculator for any word count.',
  },
  'tool-words-to-pages': {
    route: 'tool-words-to-pages',
    path: 'words-to-pages/',
    title: 'Words to Pages Converter — Convert Words to Pages',
    description:
      'Free words-to-pages converter: turn any word count into pages, double-spaced or single-spaced, at the standard 250 or 500 words per page. Works the other way too — pages back into words.',
    h1: 'Words to Pages Converter',
    intro:
      'Turn a word count into pages — or pages back into words. It uses the standard 250 words per double-spaced page and 500 per single-spaced page, and you can change the words-per-page figure if your formatting is different.',
  },
  'tool-sentence-counter': {
    route: 'tool-sentence-counter',
    path: 'sentence-counter/',
    title: 'Sentence Counter — Count Sentences Online Free',
    description:
      'Free sentence counter: paste your text and get the sentence count instantly, plus words, characters, average sentence length and the longest sentence — all in your browser, nothing stored.',
    h1: 'Sentence Counter',
    intro:
      'Paste your text and the sentence count appears instantly — plus words, characters, average sentence length and your longest sentence, so you can spot the run-ons. Everything is counted in your browser; nothing is uploaded or stored.',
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
  {
    q: 'Can I count words in a PDF or Word document?',
    a: 'Not directly — this tool has no file upload, because uploads would mean sending your text to a server. Copy the text out of your document and paste it here; the counts appear instantly.',
  },
  {
    q: 'Does the word counter work offline?',
    a: 'Yes, once the page has loaded. All counting is done by code already in your browser, so you can keep counting with no connection.',
  },
  {
    q: 'Does it count words in other languages?',
    a: 'For languages written with spaces between words — English, Urdu written in Roman script, French, Spanish and most others — yes. For Chinese, Japanese and Korean, which do not use spaces, the word count is not meaningful; use the character count instead.',
  },
  {
    q: 'What is a good word count for an essay?',
    a: 'It depends on the assignment — always check the brief first. As a rough guide, a short essay is usually 500–1,000 words, a standard essay 1,000–2,500, and a long essay or term paper 2,500–5,000. See our essay word-count guide for the details.',
  },
];

/** FAQs that get FAQPage schema — one set per page that shows an FAQ. */
export const PAGE_FAQS: Partial<Record<RouteId, FaqItem[]>> = {
  home: HOME_FAQS,
  'guide-essay-word-count': [
    {
      q: 'What is the minimum word count for IELTS Writing Task 2?',
      a: '250 words. Task 2 asks for at least 250 words; writing fewer can lower your score. Task 1 needs at least 150 words. There is no upper limit, but staying close to the minimum plus a little is usually best.',
    },
    {
      q: 'Do headings and references count towards an essay word count?',
      a: 'It depends on your institution. Many markers exclude the title, headings, reference list and appendices; some count everything. Check your assignment brief — and if it is silent, ask your teacher before you submit.',
    },
    {
      q: 'Does a hyphenated word count as one word or two?',
      a: 'Most word counters, including this one, count a hyphenated word as one word ("well-known" is 1 word). Numbers count as words too. Your marker may count differently, so treat the counter as a guide, not a legal ruling.',
    },
    {
      q: 'How do I cut words from an essay that is too long?',
      a: 'Cut filler first: remove repeated points, shorten long introductions, and replace wordy phrases ("due to the fact that" → "because"). Then check the count again — cutting 10% is usually painless, cutting 30% means rethinking the argument.',
    },
  ],
  'guide-character-limits': [
    {
      q: 'Do spaces count towards character limits?',
      a: 'Yes, on almost every platform. X, LinkedIn, Instagram and YouTube all count spaces as characters. That is why this checker counts characters with spaces for the limit bars.',
    },
    {
      q: 'What happens if my post is over the character limit?',
      a: 'Most platforms simply will not let you post it — X, for example, blocks the post button until you trim the text. Meta titles and descriptions are different: they are not hard limits, Google just truncates what it displays.',
    },
    {
      q: 'Are meta title and description limits hard limits?',
      a: 'No. Google displays roughly the first 60 characters of a title and 160 of a description; longer text still exists on the page, it just gets cut off with "..." in the search results.',
    },
    {
      q: 'Why do limits change over time?',
      a: 'Platforms change them. TikTok captions, for example, grew from 300 to 2,200 characters. The limits on this page were checked in December 2026; if a platform announces a change, this page is updated.',
    },
  ],
  'guide-words-per-page': [
    {
      q: 'How many pages is 1000 words?',
      a: 'About 4 pages double-spaced or 2 pages single-spaced, with 12pt Times New Roman and 1-inch margins. Change the font, font size or margins and the number moves — use the converter above for your exact count.',
    },
    {
      q: 'How many words is 5 pages?',
      a: 'About 1,250 words double-spaced or 2,500 words single-spaced, at the standard 250/500 words per page. That is the figure most writing guides use for 12pt Times New Roman with 1-inch margins.',
    },
    {
      q: 'Does font size change how many words fit on a page?',
      a: 'Yes — a lot. A larger font fits fewer words per page, and a smaller font fits more. The 250/500 figures assume 12pt; at 11pt a page holds roughly 10% more words, at 14pt roughly 15% fewer. Margins and line spacing move the number the same way.',
    },
    {
      q: 'Is it 250 or 500 words per page?',
      a: 'Both — it depends on spacing. A double-spaced page holds about 250 words and a single-spaced page about 500, with the same font and margins. If your teacher asks for a page count without saying which spacing, ask — the answer doubles either way.',
    },
  ],
  'guide-novel-word-count': [
    {
      q: 'How many words should my first novel be?',
      a: 'Aim for 70,000–100,000 words for a first novel in most genres. That is the range publishers are most comfortable with for a debut; very long first novels are a harder sell because they cost more to print and edit.',
    },
    {
      q: 'Is 50,000 words a novel?',
      a: 'Yes — 50,000 words is a short novel, and it is exactly the NaNoWriMo target. Most commercial novels are longer, but 50,000 is past the usual 40,000-word line where a novella becomes a novel.',
    },
    {
      q: 'How many words are in a short story?',
      a: 'Usually 1,000–7,500 words. Under 1,000 words is flash fiction, and 7,500–17,500 words is a novelette. Most literary magazines want short stories under 5,000 words — always check the magazine before you submit.',
    },
    {
      q: 'How many words should a paragraph be?',
      a: 'Typically 100–200 words, or about 3–8 sentences. There is no rule — a paragraph is one idea, so it ends when the idea ends. Online writing tends to run shorter paragraphs than print, because short blocks are easier to read on a screen.',
    },
  ],
  'guide-write-1000-words': [
    {
      q: 'How long does it take to write 1000 words?',
      a: 'Roughly 30 minutes to 2 hours for most writers. Typing 1,000 words at 40 words per minute takes about 25 minutes on its own — the rest of the time goes to thinking, choosing words and revising. Research-heavy writing takes longer.',
    },
    {
      q: 'Can I write 1000 words in 30 minutes?',
      a: 'Yes, if you know the topic well and you are drafting, not polishing. At 40 words per minute of typing, 1,000 words is about 25 minutes of keystrokes. Most people slow down because they stop to think — an outline first makes 30 minutes realistic.',
    },
    {
      q: 'How many words can I write in an hour?',
      a: 'A steady writer produces roughly 500–1,000 words of first draft per hour; a fast writer on a familiar topic can reach 1,500. Those are drafting speeds — editing, researching or writing about an unfamiliar topic all cut the number.',
    },
    {
      q: 'What slows writing down the most?',
      a: 'Research and indecision, not typing. Writers who stop mid-sentence to check a fact or reword a sentence lose more time than slow typists do. Outlining first and drafting without editing as you go are the two fixes that help most people.',
    },
  ],
};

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
