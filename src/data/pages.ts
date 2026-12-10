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
  | 'guide-resume-word-count'
  | 'tool-words-to-pages'
  | 'tool-sentence-counter'
  | 'tool-paragraph-counter'
  | 'tool-reading-time'
  | 'tool-word-frequency';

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
      'Free word counter: count words, characters, sentences and paragraphs as you type. Reading and speaking time, plus limits for X, LinkedIn and Instagram.',
    h1: 'Word Counter',
    intro:
      'Paste or type your text into this free word counter and get live word, character, sentence and paragraph counts — plus reading time, speaking time and character limits for X, LinkedIn and Instagram. Free, no sign-up, and your text never leaves your browser.',
  },
  'character-counter': {
    route: 'character-counter',
    path: 'character-counter/',
    title: 'Character Counter — Count Characters Online Free',
    description:
      'Free character counter: count characters with and without spaces as you type. Check your text against X, LinkedIn, Instagram and meta limits.',
    h1: 'Character Counter',
    intro:
      'This free character counter counts characters with and without spaces as you type — plus words, sentences and paragraphs. Check your text against the character limits for X, LinkedIn, Instagram bios and captions, and meta titles and descriptions. Free, no sign-up, nothing uploaded.',
  },
  'case-converter': {
    route: 'case-converter',
    path: 'case-converter/',
    title: 'Case Converter — Uppercase, Lowercase & Title Case',
    description:
      'Free case converter: change text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words in one click. No sign-up, nothing stored.',
    h1: 'Case Converter',
    intro:
      'This free case converter changes any text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words instantly. Paste your text, pick a case, copy the result. Free, no sign-up, nothing stored.',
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
    title: 'Privacy Policy — JustWordCount (Nothing Uploaded)',
    description:
      'JustWordCount privacy policy: your text never leaves your browser, no accounts, no cookies, no analytics. Read the short, plain policy.',
    h1: 'Privacy Policy',
    intro:
      'Short version: we do not collect your text. Counting happens in your browser, nothing you type is uploaded or shared. The counter saves a copy only in your own browser, and Clear deletes it. The full policy is below.',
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
      'How to count words for an essay: typical counts for short, standard and long essays, what counts as a word, IELTS minimums and how to hit your target.',
    h1: 'How to Count Words for an Essay',
    intro:
      'Essays live or die by their word count — too short and the argument is thin, too long and marks can be lost. This guide explains how to count words for an essay: the typical counts, what actually counts as a word, the IELTS minimums, and how to check your essay with the free counter above.',
  },
  'guide-character-limits': {
    route: 'guide-character-limits',
    path: 'character-limits/',
    title: 'Character Limits for X, LinkedIn, Instagram, YouTube & More',
    description:
      'Character limits for X (280), LinkedIn (3,000), Instagram bio (150) and caption (2,200), YouTube, TikTok, Facebook and meta tags — with a live checker.',
    h1: 'Character Limits for X, LinkedIn, Instagram & More',
    intro:
      'Every platform cuts you off at a different length. This guide lists the character limits for X, LinkedIn, Instagram, Facebook, YouTube, TikTok and Google meta tags — and the live checker below tells you where your text stands, as you type.',
  },
  'guide-words-per-page': {
    route: 'guide-words-per-page',
    path: 'how-many-words-per-page/',
    title: 'How Many Words Per Page? Words to Pages Converter',
    description:
      'How many words per page? About 250 per double-spaced page and 500 per single-spaced page (12pt Times New Roman, 1-inch margins). Use the live converter.',
    h1: 'How Many Words Per Page?',
    intro:
      'The short answer to how many words per page: about 250 words fill one double-spaced page, and about 500 fill one single-spaced page — with 12pt Times New Roman and 1-inch margins. Use the live converter below for your exact count, then read on for the tables and what changes the number.',
  },
  'guide-novel-word-count': {
    route: 'guide-novel-word-count',
    path: 'how-many-words-in-a-novel/',
    title: 'How Many Words in a Novel? Short Story & Book Counts',
    description:
      'How many words in a novel? Most novels run 70,000–120,000 words, a novella 20,000–50,000, a short story 1,000–7,500 and a paragraph 100–200.',
    h1: 'How Many Words in a Novel?',
    intro:
      'How many words in a novel? Most novels run 70,000–120,000 words, but the right length depends on the kind of book — a young-adult novel is not a fantasy epic. This guide gives the typical ranges publishers and writing guides use, for novels, novellas, short stories, paragraphs and books in general.',
  },
  'guide-write-1000-words': {
    route: 'guide-write-1000-words',
    path: 'how-long-to-write-1000-words/',
    title: 'How Long to Write 1,000 Words? Time by Task & Calculator',
    description:
      'How long to write 1,000 words? Roughly 30 minutes to 2 hours for most writers, depending on the task. See the time by task and a live calculator.',
    h1: 'How Long Does It Take to Write 1000 Words?',
    intro:
      'How long does it take to write 1,000 words? For most writers, roughly 30 minutes to 2 hours — typing it out is the fast part; thinking, researching and revising are what take the time. This guide breaks it down by task, explains what slows writing down, and has a live calculator for any word count.',
  },
  'tool-words-to-pages': {
    route: 'tool-words-to-pages',
    path: 'words-to-pages/',
    title: 'Words to Pages Converter — Convert Words to Pages',
    description:
      'Free words-to-pages converter: turn any word count into pages, double- or single-spaced, at 250 or 500 words per page — or pages back into words.',
    h1: 'Words to Pages Converter',
    intro:
      'This words-to-pages converter turns a word count into pages — or pages back into words. It uses the standard 250 words per double-spaced page and 500 per single-spaced page, and you can change the words-per-page figure if your formatting is different.',
  },
  'tool-sentence-counter': {
    route: 'tool-sentence-counter',
    path: 'sentence-counter/',
    title: 'Sentence Counter — Count Sentences Online Free',
    description:
      'Free sentence counter: paste your text and get the sentence count instantly, plus words, characters, average sentence length and the longest sentence.',
    h1: 'Sentence Counter',
    intro:
      'Paste your text into the sentence counter and the sentence count appears instantly — plus words, characters, average sentence length and your longest sentence, so you can spot the run-ons. Everything is counted in your browser; nothing is uploaded or stored.',
  },
  'tool-paragraph-counter': {
    route: 'tool-paragraph-counter',
    path: 'paragraph-counter/',
    title: 'Paragraph Counter — Count Paragraphs Online Free',
    description:
      'Free paragraph counter: paste your text and count paragraphs instantly, plus words, characters and average words per paragraph. No sign-up, nothing stored.',
    h1: 'Paragraph Counter',
    intro:
      'This free paragraph counter counts the paragraphs in your text instantly — plus words, characters and average words per paragraph. Paste an essay, a blog post or a cover letter and see its shape at a glance. Free, no sign-up, nothing stored.',
  },
  'tool-reading-time': {
    route: 'tool-reading-time',
    path: 'reading-time-calculator/',
    title: 'Reading Time Calculator — How Long to Read?',
    description:
      'Reading time calculator: work out how long any text takes to read at your speed — paste text or enter a word count, pick a reading speed, get the time.',
    h1: 'Reading Time Calculator',
    intro:
      'This reading time calculator works out how long any text takes to read — paste your text or enter a word count, pick a reading speed, and get the time. Reading time is shown for your speed, with the speaking time alongside it. Free, no sign-up, nothing stored.',
  },
  'tool-word-frequency': {
    route: 'tool-word-frequency',
    path: 'word-frequency-counter/',
    title: 'Word Frequency Counter — Most Common Words',
    description:
      'Free word frequency counter: paste your text and see every word ranked by how often it appears, with counts and shares. No sign-up, nothing stored.',
    h1: 'Word Frequency Counter',
    intro:
      'This free word frequency counter ranks every word in your text by how often it appears — with counts and shares, most common first. Paste an essay, an article or a story and spot the words you overuse. Free, no sign-up, nothing stored.',
  },
  'guide-resume-word-count': {
    route: 'guide-resume-word-count',
    path: 'resume-word-count/',
    title: 'Resume Word Count — How Many Words in a Resume?',
    description:
      'Resume word count: how many words in a resume and a cover letter, the one-page rule, and how to check your resume with a free word counter.',
    h1: 'How Many Words in a Resume & Cover Letter?',
    intro:
      'How many words in a resume? Most one-page resumes run 400–600 words, and most cover letters 250–400 — but no employer counts your words, the page is the real limit. This guide gives the typical ranges, the one-page rule, and how to check your resume with the free counter above.',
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
    a: 'No — your text never leaves your device. All counting happens locally in your browser, and nothing is uploaded or shared. The counter does save a copy in your own browser (auto-save), so reloading the page keeps your draft; pressing Clear deletes that saved copy.',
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
    a: 'Yes, for Word documents: use the Upload file button above the counter. It reads .txt and .docx files entirely in your browser — nothing is sent to a server. PDFs are not supported yet, so copy the text out of a PDF and paste it here; the counts appear instantly.',
  },
  {
    q: 'What is a good readability score?',
    a: 'For a general audience, aim for a Flesch–Kincaid grade of 8 or below and a Gunning Fog index under 12 — that is plain English most adults can read on first pass. The scores are estimates: they count sentence and word length, not meaning, so use them as a guide and trust your own reading too.',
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
    {
      q: 'How many words is a 5-paragraph essay?',
      a: 'Usually 500–1,000 words: an introduction of about 100 words, three body paragraphs of 100–200 words each, and a short conclusion. Your assignment brief wins — if it gives a number, use that.',
    },
    {
      q: 'Do quotes count in an essay word count?',
      a: 'Almost always yes, including long block quotes. Paste the full essay, quotes included, into the counter — and check whether your marker excludes the reference list and headings, because those rules vary.',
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
    {
      q: 'What is the character limit for a YouTube title?',
      a: '100 characters. YouTube cuts longer titles off in search results and on the video page, so the important words should come first. Video descriptions allow 5,000 characters.',
    },
    {
      q: 'How many characters can a Facebook post be?',
      a: '63,206 characters — far more than any other social platform. In practice Facebook shortens very long posts behind a "See more" link, so the first few lines still do the work.',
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
    {
      q: 'How many pages is 3,000 words double-spaced?',
      a: 'About 12 pages double-spaced, or 6 pages single-spaced, at the standard 250/500 words per page. Use the converter above if your font or margins are different.',
    },
    {
      q: 'How many words is 20 pages double-spaced?',
      a: 'About 5,000 words, at 250 words per double-spaced page — or 10,000 words single-spaced. That is the figure most writing guides use for 12pt Times New Roman with 1-inch margins.',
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
    {
      q: 'How many words is a typical chapter?',
      a: 'There is no rule, but most chapters in commercial fiction run about 1,500–5,000 words. Short chapters under 1,000 words are common in thrillers; long ones over 5,000 are common in literary fiction and fantasy.',
    },
    {
      q: 'How many pages is a 100,000-word novel?',
      a: 'Roughly 330–400 printed pages, at about 250–300 words per printed page. The exact number depends on the book\u2019s trim size, font and margins — a large-print edition runs longer, a small paperback shorter.',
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
    {
      q: 'How long does it take to write 2,000 words?',
      a: 'Typing alone takes about 50 minutes at 40 words per minute. A first draft takes longer — roughly 2–4 hours for a blog post or essay, and more for research-heavy writing. The calculator above gives the time for any word count and pace.',
    },
    {
      q: 'How many words can I write in a day?',
      a: 'It depends on the task and the day. A steady pace is 1,000–2,000 words of first draft; a focused day on a familiar topic can reach 3,000–5,000. NaNoWriMo writers aim for about 1,667 words a day to reach 50,000 in a month.',
    },
  ],
  'character-counter': [
    {
      q: 'Does the character counter count spaces?',
      a: 'Yes — the "with spaces" number counts every character including spaces, tabs and line breaks, because that is the number social platforms use for their limits. The "without spaces" number is shown next to it for cases where spaces do not count.',
    },
    {
      q: 'How many characters can an X post be?',
      a: '280 characters per post. X counts spaces, and it weights emoji and Chinese, Japanese and Korean characters as 2, and every link as 23 — so a post with an emoji can run out sooner than the plain count suggests.',
    },
    {
      q: 'Do emojis count as one character or two?',
      a: 'In this counter, an emoji counts as 2 characters, because the counter counts JavaScript string length and most emoji take two units. X counts emoji as 2 as well, so the number here matches what X will count.',
    },
    {
      q: 'Can I check an Instagram bio with this counter?',
      a: 'Yes. Paste your bio text and watch the "with spaces" count — Instagram bios allow 150 characters. Captions allow 2,200. The character limits guide lists every platform\u2019s limits.',
    },
    {
      q: 'Why does another tool show a different character count?',
      a: 'Mostly because of spaces and emoji. Some tools count without spaces, some count each emoji as 1, and X weights emoji and CJK characters as 2. This counter shows both with-spaces and without-spaces counts, and counts emoji as 2, so compare the same number.',
    },
  ],
  'case-converter': [
    {
      q: 'What is the difference between Title Case and Capitalized Words?',
      a: 'Title Case leaves small words lowercase — a, an, the, and, but, or, for, nor, on, at, to, by, in, of, with, from, as — unless they open or close the title. Capitalized Words capitalises the first letter of every word, with no exceptions.',
    },
    {
      q: 'Does the case converter keep acronyms like NASA in capitals?',
      a: 'No — Title Case, Sentence case and Capitalized Words all lowercase the text first, so "NASA" becomes "Nasa". If a word must stay in capitals, fix it after converting, or use UPPERCASE for that word on its own.',
    },
    {
      q: 'Can I convert a whole document at once?',
      a: 'Yes — paste the whole text in and pick a case. The tool has no word limit, and the conversion happens in your browser, so nothing is uploaded.',
    },
    {
      q: 'What is Sentence case used for?',
      a: 'Normal writing: only the first word of each sentence is capitalised, which is the standard for body text, emails and essays. It is the case to pick when you want text to read normally after converting from all-caps.',
    },
    {
      q: 'Does the case converter work with other languages?',
      a: 'For languages that use upper and lowercase letters — English, French, German, Spanish and others — yes. Scripts without letter case, such as Chinese or Arabic, have nothing to convert, so the text comes back unchanged.',
    },
  ],
  'tool-words-to-pages': [
    {
      q: 'How many pages is 1,000 words?',
      a: 'About 4 pages double-spaced or 2 pages single-spaced, with 12pt Times New Roman and 1-inch margins. Change the font, size or margins and the number moves — the converter above lets you set your own words-per-page figure.',
    },
    {
      q: 'How do I convert pages to words?',
      a: 'Switch the converter to the "Pages → Words" tab, enter the page count and pick the spacing. It uses the same 250 words per double-spaced page and 500 per single-spaced page, so 5 double-spaced pages is about 1,250 words.',
    },
    {
      q: 'What words-per-page figure should I use?',
      a: '250 for double-spaced and 500 for single-spaced, at 12pt Times New Roman with 1-inch margins — the figures most writing guides publish. If your formatting is different, change the figure in the converter and the answer follows.',
    },
    {
      q: 'Does this converter count the words in my text?',
      a: 'No — it converts numbers, not text. It turns a word count into pages (or pages into words). To count the words in a piece of writing, paste it into the free word counter.',
    },
    {
      q: 'Why do two converters give different page counts?',
      a: 'Because they assume different words per page. Some use 250 per double-spaced page and some use 275 or 300. The figure depends on font, font size and margins — this converter shows the figure it uses, and lets you change it, so you can match your own formatting.',
    },
  ],
  'tool-sentence-counter': [
    {
      q: 'How are sentences counted?',
      a: 'A sentence ends at a full stop, exclamation mark or question mark. Text with no terminator but with words counts as one sentence. The counter also shows your average sentence length and your longest sentence.',
    },
    {
      q: 'Does "Mr." count as the end of a sentence?',
      a: 'Yes — abbreviations like "Mr." are not special-cased, so the counter treats the full stop as a sentence end. That is how most free counters behave; if your text has many abbreviations, the sentence count will read a little high.',
    },
    {
      q: 'What is a good average sentence length?',
      a: 'Most plain-English guides suggest keeping the average under 20 words. That is a guide, not a rule — a mix of short and long sentences reads best, and the breakdown below shows your longest sentences so you can spot the run-ons.',
    },
    {
      q: 'Can I count sentences in other languages?',
      a: 'For languages that end sentences with . ! or ?, yes — the counter splits on those marks whatever the language. Languages that use different sentence punctuation will not split the same way.',
    },
    {
      q: 'Does the sentence counter show my longest sentence?',
      a: 'Yes. Below the counts, the breakdown lists every sentence with its word count, and the longest one is marked — so the run-ons are the first thing you see.',
    },
  ],
  'tool-paragraph-counter': [
    {
      q: 'How are paragraphs counted?',
      a: 'A paragraph is a non-empty line: every line with words counts as one paragraph, and blank lines separate them. A line with only spaces does not count. That is the rule most free counters use, and it matches how the word counter on this site counts paragraphs too.',
    },
    {
      q: 'How many words should a paragraph be?',
      a: 'Typically 100–200 words, or about 3–8 sentences. There is no rule — a paragraph is one idea, so it ends when the idea ends. Online writing runs shorter: blog posts and web articles often use paragraphs of 50–100 words because short blocks are easier to read on a screen.',
    },
    {
      q: 'Does a blank line between paragraphs matter?',
      a: 'Yes — the blank line is what marks the break. Two blocks of text with no blank line between them count as one paragraph, even if they look like two. If your count looks low, check for missing blank lines first.',
    },
    {
      q: 'Can a paragraph be one sentence long?',
      a: 'Yes. A single-sentence paragraph is fine for emphasis, and it is common online. What matters is that the paragraph holds one idea — a one-sentence paragraph that does that reads fine, and a 300-word paragraph that does that reads fine too.',
    },
    {
      q: 'Why does another tool show a different paragraph count?',
      a: 'Mostly because of blank lines and indentation. Some tools count indented first lines as paragraph breaks; this counter counts non-empty lines only. A document with single line breaks and no blank lines can also split differently between tools — add a blank line between paragraphs for a consistent count.',
    },
  ],
  'tool-reading-time': [
    {
      q: 'How is reading time calculated?',
      a: 'Reading time is your word count divided by your reading speed in words per minute. At the average speed of 238 words per minute, 1,000 words takes about 4 minutes 12 seconds. Pick a different speed and the time changes with it.',
    },
    {
      q: 'What is the average reading speed?',
      a: 'About 238 words per minute for an average adult — the figure this site uses everywhere for reading time. Slow readers run about 150 words per minute and fast readers about 300, but the difficulty of the text moves the real number more than the preset does.',
    },
    {
      q: 'How long does it take to read 10,000 words?',
      a: 'About 42 minutes at the average speed of 238 words per minute. At a slow 150 words per minute it is about 1 hour 7 minutes, and at a fast 300 it is about 33 minutes. Type the number into the calculator above for the exact time at your speed.',
    },
    {
      q: 'Is reading time the same as speaking time?',
      a: 'No — speaking is slower. The average speaking speed is about 150 words per minute, so speaking 1,000 words takes about 6 minutes 40 seconds while reading them takes about 4 minutes 12 seconds. The calculator shows both numbers for the same text.',
    },
    {
      q: 'Does the calculator count the words in my text?',
      a: "Yes, if you use the 'Paste text' tab — it counts the words in what you paste and works out the time from that. If you already know the word count, use the 'Enter word count' tab and type the number in instead.",
    },
  ],
  'tool-word-frequency': [
    {
      q: 'What is the difference between word frequency and keyword density?',
      a: 'Frequency ranks every word by how often it appears, with counts first. Keyword density shows only the top 10 content words and each word’s share of all words, to say what the text is about. Use frequency to find repetition; use density to check what a page is really about.',
    },
    {
      q: "Why are words like 'the' and 'and' missing?",
      a: "Common words are left out by default because they appear in every text and say nothing about yours. Tick 'Include common words' and they appear in the list, ranked like any other word.",
    },
    {
      q: 'How is the share percentage worked out?',
      a: "A word's share is its count divided by the total word count. If 'fox' appears 5 times in 100 words, its share is 5%. The share is always of all words in the text, including the common words that are hidden from the list.",
    },
    {
      q: "Does the counter treat 'Word' and 'word' as the same word?",
      a: "Yes — words are lowercased before counting, so 'Word', 'word' and 'WORD' all count as 'word'. Punctuation is stripped too, so 'fox.' and 'fox' are the same word. Numbers count as words.",
    },
    {
      q: 'How many times should a word appear in an essay?',
      a: 'There is no right number — it depends on the word. A key term repeated through an essay is normal; the same ordinary word in every sentence is not. If one word tops the list by a wide margin, read those sentences back and see whether a synonym or a cut would help.',
    },
  ],
  'guide-resume-word-count': [
    {
      q: 'How many words should a resume be?',
      a: 'Most one-page resumes run 400–600 words. The page matters more than the count: one page is the standard for most job seekers, and two pages is fine once you have roughly ten years of experience or a long list of relevant roles. No employer counts your words — they skim the page.',
    },
    {
      q: 'How many words in a cover letter?',
      a: 'Usually 250–400 words — about half a page to a full page, in three or four paragraphs. Shorter than 200 words can look thin; longer than 400 starts to repeat the resume. One page is the hard limit for a cover letter.',
    },
    {
      q: 'Is a two-page resume OK?',
      a: 'Yes, once you have the experience to fill it — roughly ten years, or a senior role with a long record. For a first job or a career change, one page is still the expectation. Two pages of padding hurt more than one tight page helps.',
    },
    {
      q: 'Do bullet points count towards resume word count?',
      a: 'Yes, if you paste the whole resume into a counter — bullets, headings and all. That is fine for checking length, because the page is what matters, not a strict number. If a job post gives a word limit for a cover letter, count the letter text only, not the address block.',
    },
    {
      q: 'Should a resume be one page?',
      a: 'For most job seekers, yes — one page is the standard, and hiring managers expect it. The exceptions are senior candidates, academics and anyone whose relevant experience genuinely needs the second page. When in doubt, one tight page beats two loose ones.',
    },
  ],
};

export interface HowToStep {
  name: string;
  text: string;
}

/**
 * Genuine step lists shown as <ol> on the page AND emitted as HowTo
 * JSON-LD by the prerenderer — one source, so schema and visible
 * steps can never drift apart. Only pages with real steps are listed.
 */
export const HOWTO_STEPS: Partial<Record<RouteId, HowToStep[]>> = {
  'case-converter': [
    {
      name: 'Paste your text',
      text: 'Paste or type the text you want to change into the box at the top of the page.',
    },
    {
      name: 'Pick a case',
      text: 'Choose UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words — the converted text appears at once.',
    },
    {
      name: 'Copy the result',
      text: 'Use the "Copy result" button to copy the converted text, then paste it into your document, email or post.',
    },
  ],
  'tool-words-to-pages': [
    {
      name: 'Enter your word count',
      text: 'Type the number of words into the converter — 1,000 is already filled in as an example.',
    },
    {
      name: 'Pick your line spacing',
      text: 'Choose Double-spaced or Single-spaced. The converter uses 250 words per double-spaced page and 500 per single-spaced page.',
    },
    {
      name: 'Read the result — or convert back',
      text: 'The page count appears at once. Switch to the "Pages → Words" tab to turn a page count back into words, or change the words-per-page figure to match your formatting.',
    },
  ],
  'guide-essay-word-count': [
    {
      name: 'Check the brief',
      text: 'Read your assignment brief first: it sets the target and the rules for what counts as a word.',
    },
    {
      name: 'Paste your essay',
      text: 'Paste the full essay, quotes included, into the word counter at the top of the page.',
    },
    {
      name: 'Compare and adjust',
      text: 'Compare the count with your target. If you are over, cut filler first; if you are under, add an example or a counter-argument.',
    },
  ],
  'tool-paragraph-counter': [
    {
      name: 'Paste your text',
      text: 'Paste or type the text you want to check into the box at the top of the page.',
    },
    {
      name: 'Read the counts',
      text: 'The paragraph, word and character counts appear at once, with the average words per paragraph.',
    },
    {
      name: 'Split the long ones',
      text: 'Open the paragraph breakdown, find the longest paragraph, and split it where the idea changes.',
    },
  ],
  'tool-reading-time': [
    {
      name: 'Give the length',
      text: "Paste your text, or switch to 'Enter word count' and type the number of words.",
    },
    {
      name: 'Pick your speed',
      text: 'Choose Slow (150 words per minute), Average (238) or Fast (300), or type your own speed.',
    },
    {
      name: 'Read the time',
      text: 'The reading time appears at once, with the speaking time for the same words alongside it.',
    },
  ],
  'tool-word-frequency': [
    {
      name: 'Paste your text',
      text: 'Paste or type the text you want to check into the box at the top of the page.',
    },
    {
      name: 'Choose what to count',
      text: 'Leave common words out to see what the text is about, or tick the box to count every word.',
    },
    {
      name: 'Read the list',
      text: 'The words are ranked most common first, with counts and shares — the words at the top are the ones to check for repetition.',
    },
  ],
  'guide-resume-word-count': [
    {
      name: 'Paste your resume',
      text: 'Paste the full resume, bullets and headings included, into the word counter at the top of the page.',
    },
    {
      name: 'Compare with the target',
      text: 'A one-page resume is usually 400–600 words; a cover letter is usually 250–400.',
    },
    {
      name: 'Trim to the page',
      text: 'If you are over, cut filler and repeated points first — the page is the limit, not the number.',
    },
  ],
};

/** Display names for the HowTo schema — the visible <ol> heading on
 *  each page uses the same words. */
export const HOWTO_NAME: Partial<Record<RouteId, string>> = {
  'case-converter': 'How to use the case converter',
  'tool-words-to-pages': 'How to use the words-to-pages converter',
  'guide-essay-word-count': "How to check your essay's word count",
  'tool-paragraph-counter': 'How to use the paragraph counter',
  'tool-reading-time': 'How to use the reading-time calculator',
  'tool-word-frequency': 'How to use the word frequency counter',
  'guide-resume-word-count': "How to check your resume's word count",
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
