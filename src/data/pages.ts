export type RouteId =
  | 'home'
  | 'character-counter'
  | 'case-converter'
  | 'about'
  | 'privacy'
  | 'contact'
  | 'terms'
  | 'disclaimer'
  | 'cookie-policy'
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

/** Verified entity data, identical on every Company & Trust page. */
export const FOUNDER_NAME = 'Muhammad Mansoor Haidar';
export const FOUNDER_ADDRESS = 'H3, Johar Town, Lahore, Pakistan';
export const CONTACT_PHONE_DISPLAY = '03409290101';
export const CONTACT_PHONE_TEL = 'tel:+923409290101';
export const CONTACT_WHATSAPP = 'https://wa.me/923409290101';
export const SUPPORT_HOURS = 'Monday – Saturday, 9:00 AM – 6:00 PM PKT';
export const TRUST_UPDATED = '15 December 2026';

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
      'Free character counter: count characters with and without spaces as you type, and check X, LinkedIn, Instagram and meta limits before you post anything.',
    h1: 'Character Counter',
    intro:
      'This free character counter counts characters with and without spaces as you type — plus words, sentences and paragraphs. Check your text against the character limits for X, LinkedIn, Instagram bios and captions, and meta titles and descriptions. Free, no sign-up, nothing uploaded.',
  },
  'case-converter': {
    route: 'case-converter',
    path: 'case-converter/',
    title: 'Case Converter — Uppercase, Lowercase & Title Case',
    description:
      'Free case converter: change text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words in one click. No sign-up, and nothing is stored.',
    h1: 'Case Converter',
    intro:
      'This free case converter changes any text to UPPERCASE, lowercase, Title Case, Sentence case or Capitalized Words instantly. Paste your text, pick a case, copy the result. Free, no sign-up, nothing stored.',
  },
  about: {
    route: 'about',
    path: 'about/',
    title: 'About JustWordCount — Free Word & Character Counter',
    description:
      'About JustWordCount: free word, character, sentence and paragraph counters plus guides, run by Muhammad Mansoor Haidar. No sign-up, nothing uploaded.',
    h1: 'About JustWordCount: Free Word & Character Counting Tools',
    intro:
      'JustWordCount is a free, independent set of writing tools — word, character, sentence and paragraph counters, a case converter and practical guides — that run entirely in your browser. No account, no uploads: your text never leaves your device.',
  },
  privacy: {
    route: 'privacy',
    path: 'privacy-policy/',
    title: 'Privacy Policy — JustWordCount (Nothing Uploaded)',
    description:
      'JustWordCount privacy policy: text is counted in your browser and never uploaded. No accounts, no ads; Google Analytics only with your consent.',
    h1: 'Privacy Policy — JustWordCount',
    intro:
      'Short version: counting happens in your browser and your text is not uploaded to any server. The word counter saves your text and word goal only in your own browser; Clear deletes the saved text and Clear goal deletes the goal. The full policy is below.',
  },
  contact: {
    route: 'contact',
    path: 'contact/',
    title: 'Contact JustWordCount — Support & Corrections',
    description:
      'Contact JustWordCount: call or WhatsApp 03409290101, email support@justwordcount.com, or use the form. Support Mon–Sat, 9 AM–6 PM PKT, from Lahore.',
    h1: 'Contact JustWordCount – Support, Corrections & Questions',
    intro:
      'Found a bug, want a feature, or have a question about a count? Call or WhatsApp us, email support@justwordcount.com, or use the form below — it opens your own email app with the message ready to send.',
  },
  terms: {
    route: 'terms',
    path: 'terms/',
    title: 'Terms of Use — JustWordCount Free Tools',
    description:
      'JustWordCount terms of use: free browser-based counting tools provided as-is, no account required. Personal use welcome; automated scraping is not.',
    h1: 'Terms of Use — JustWordCount',
    intro:
      'Plain-language terms for free tools. JustWordCount is provided as-is, with no account and no cost — the terms below say what you can expect from us and what we expect from you.',
  },
  disclaimer: {
    route: 'disclaimer',
    path: 'disclaimer/',
    title: 'Disclaimer — JustWordCount Counts & Guides',
    description:
      'JustWordCount disclaimer: counts and guides are informational estimates. Institutions count differently — always confirm limits with your marker.',
    h1: 'Official Disclaimer — JustWordCount',
    intro:
      'JustWordCount is an independent, free writing-tools website operated by Muhammad Mansoor Haidar. Counts, converters and guides are informational estimates, not official rulings — your institution, publisher or platform has the final word on its own limits.',
  },
  'cookie-policy': {
    route: 'cookie-policy',
    path: 'cookie-policy/',
    title: 'Cookie Policy — JustWordCount (Consent-Based Analytics)',
    description:
      'JustWordCount cookie policy: Google Analytics cookies only after you accept; no ads. Browser localStorage saves your text and goal on your device.',
    h1: 'Cookie Policy — JustWordCount',
    intro:
      'JustWordCount sets Google Analytics cookies only after you accept the consent banner. Your own browser localStorage keeps your counter text and word goal on your device so a reload can restore them.',
  },
  'guide-essay-word-count': {
    route: 'guide-essay-word-count',
    path: 'essay-word-count/',
    title: 'How to Count Words for an Essay (Word Count Guide)',
    description:
      'How to count words for an essay: typical counts for short, standard and long essays, what counts as a word, IELTS minimums and how to hit your target.',
    h1: 'How to Count Words for an Essay',
    intro:
      'Count your essay against the target in your brief, using the free counter on this page. For IELTS Writing, write at least 150 words for Task 1 and at least 250 words for Task 2. Below, you will find typical essay lengths, what counts as a word, and how to trim or expand a draft to fit.',
  },
  'guide-character-limits': {
    route: 'guide-character-limits',
    path: 'character-limits/',
    title: 'Character Limits for X, LinkedIn, Instagram, YouTube & More',
    description:
      'Character limits for X (280), LinkedIn (3,000), Instagram bio (150) and caption (2,200), YouTube, TikTok, Facebook and meta tags — with a live checker.',
    h1: 'Character Limits for X, LinkedIn, Instagram & More',
    intro:
      'An X post allows 280 characters, a LinkedIn post 3,000, an Instagram bio 150 and a YouTube title 100. Paste your text into the checker on this page to see where it stands, then use the sourced table below for every platform limit, including which figures are official and which are only reported.',
  },
  'guide-words-per-page': {
    route: 'guide-words-per-page',
    path: 'how-many-words-per-page/',
    title: 'How Many Words Per Page? Words to Pages Converter',
    description:
      'How many words per page? About 250 per double-spaced page and 500 per single-spaced page (12pt Times New Roman, 1-inch margins). Use the live converter.',
    h1: 'How Many Words Per Page?',
    intro:
      'How many words per page? About 250 words fill a double-spaced page and about 500 fill a single-spaced page, using 12pt Times New Roman with 1-inch margins. Treat both figures as planning estimates, not measurements: font, spacing, headings and dialogue move the real total. Convert your count below, then check the tables.',
  },
  'guide-novel-word-count': {
    route: 'guide-novel-word-count',
    path: 'how-many-words-in-a-novel/',
    title: 'How Many Words in a Novel? Short Story & Book Counts',
    description:
      'How many words in a novel? A novel starts at 40,000 words; most adult novels run 50,000–110,000. See genre, novella, short-story and chapter ranges below.',
    h1: 'How Many Words in a Novel?',
    intro:
      'How many words in a novel? A novel starts at 40,000 words under the Hugo Award categories, while most adult novels run about 50,000–110,000 words. Genre moves the target: young-adult books usually sit lower, science fiction higher. Use the ranges below to place your draft, then count it in the tool.',
  },
  'guide-write-1000-words': {
    route: 'guide-write-1000-words',
    path: 'how-long-to-write-1000-words/',
    title: 'How Long to Write 1,000 Words? Time by Task & Calculator',
    description:
      'How long to write 1,000 words? Typing alone takes about 19 minutes at 52 wpm; drafting usually takes 40 minutes to 2 hours. See times by pace and task.',
    h1: 'How Long Does It Take to Write 1000 Words?',
    intro:
      'How long to write 1,000 words? Typing them takes about 19 minutes at the study average of 52 words per minute, but drafting usually takes 40 minutes to 2 hours once thinking and revising count. Your pace depends on the task. Pick a pace in the calculator, then plan your session.',
  },
  'tool-words-to-pages': {
    route: 'tool-words-to-pages',
    path: 'words-to-pages/',
    title: 'Words to Pages Converter — 500 & 1,000 Words to Pages',
    description:
      'Words to pages converter: how many pages is 500 words or 1,000 words? Convert words to pages double- or single-spaced, or pages back into words, free.',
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
      'Free word frequency counter: paste your text and see every word ranked by how often it appears, with counts and shares. No sign-up, and nothing is stored.',
    h1: 'Word Frequency Counter',
    intro:
      'This free word frequency counter ranks every word in your text by how often it appears — with counts and shares, most common first. Paste an essay, an article or a story and spot the words you overuse. Free, no sign-up, nothing stored.',
  },
  'guide-resume-word-count': {
    route: 'guide-resume-word-count',
    path: 'resume-word-count/',
    title: 'Resume Word Count — How Many Words in a Resume?',
    description:
      'How many words in a resume? Most one-page resumes run 400–600 words and cover letters 250–400. Check yours free, then cut or expand to fit the page today.',
    h1: 'How Many Words in a Resume & Cover Letter?',
    intro:
      'Resume word count: most one-page resumes run about 400–600 words, and most cover letters about 250–400 words on one page. No employer sets a universal word count, so fit and relevance matter more than an exact total. Paste yours below, compare the range, then trim or expand.',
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
  contact: [
    {
      q: 'How do I report a wrong count?',
      a: 'Email support@justwordcount.com or WhatsApp 03409290101 with a short example of the text, the count you expected, and your browser name. Counting rules are stated on the site — a word is a run of characters with no whitespace, hyphenated words count as one, and abbreviations such as “Mr.” count as sentence ends.',
    },
    {
      q: 'Is my text uploaded when I use the counter?',
      a: 'No. Counting runs in your browser. The word counter auto-saves your text and word goal in your own browser storage only; Clear deletes the saved text and Clear goal deletes the goal.',
    },
    {
      q: 'Can JustWordCount change my essay or document?',
      a: 'No. The tools only count and convert text you paste; they cannot edit your document, submit work, or change any institution record. Your text stays yours.',
    },
    {
      q: 'When will I get a reply?',
      a: 'Support hours are Monday to Saturday, 9:00 AM to 6:00 PM PKT. Include an email address if you want a reply — without one, we cannot answer back.',
    },
  ],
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
    {
      q: 'How many words is a 1,000-word essay in pages?',
      a: 'About four double-spaced pages or two single-spaced pages at the standard 250 and 500 words per page. Your formatting moves the real figure, so check the document itself when a page limit also applies.',
    },
    {
      q: 'What if my essay is under the word count?',
      a: 'Add substance before padding: an example, a counter-argument, or a paragraph that answers an objection. If you are far under, your argument is probably thin, so expand the weakest section rather than stretching every sentence.',
    },
    {
      q: 'Does the word counter count headings and references?',
      a: 'It counts everything you paste. If your brief excludes headings or the reference list, paste the body on its own for the official total, then paste the whole document to see the difference.',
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
    {
      q: 'How many characters is a LinkedIn post?',
      a: 'A LinkedIn post can contain up to 3,000 characters, according to LinkedIn Help. Only the opening lines show before the see-more fold, so put your point first and let the detail follow.',
    },
    {
      q: 'How many characters can an Instagram caption be?',
      a: 'An Instagram caption can run to 2,200 characters, and a bio to 150. Instagram Help states the bio figure; Meta developer documentation states the caption figure. Hashtags and spaces count towards both.',
    },
    {
      q: 'Is the Facebook post limit official?',
      a: 'No. A limit of 63,206 characters is widely reported, but Meta publishes no official number. Treat it as a planning guide and trust the editor in the app if the two ever disagree.',
    },
  ],
  'guide-words-per-page': [
    {
      q: 'How many pages is 1,000 words?',
      a: 'About 4 pages double-spaced or 2 pages single-spaced at 250 and 500 words per page. Your formatted document can differ when headings, lists or dialogue take space, so divide your real count by your measured words per page for a closer estimate.',
    },
    {
      q: 'How many words is 5 pages?',
      a: 'About 1,250 words double-spaced or 2,500 words single-spaced. If your brief gives 5 pages without naming the spacing, ask which spacing applies before you draft, because the target doubles between the two answers.',
    },
    {
      q: 'Is it 250 or 500 words per page?',
      a: 'Use 250 for double spacing and 500 for single spacing. Both figures assume 12pt type and 1-inch margins. Purdue OWL lists double spacing, a legible 12pt font and 1-inch margins for MLA papers, which is the format behind the 250-word estimate.',
    },
    {
      q: 'How many words fit on a page at 1.5 spacing?',
      a: 'About 333 words, by arithmetic: 500 single-spaced words divided by 1.5. Treat 330 as a planning figure and measure one full page of your own document when the page limit matters.',
    },
    {
      q: 'Does font size change words per page?',
      a: 'Yes. Larger type leaves room for fewer words and smaller type fits more, while a wider font fits fewer words per line than a narrow one. Do not shrink type to meet a page limit unless your brief allows that format.',
    },
    {
      q: 'How many pages is 3,000 words double-spaced?',
      a: 'About 12 pages double-spaced, or 6 pages single-spaced, at the standard figures. A 3,000-word draft with many short paragraphs or headings can run past 12 formatted pages even though the word count stays the same.',
    },
    {
      q: 'How do I measure my own words per page?',
      a: 'Copy one full page of solid prose, paste it into the word counter, and note the count. Repeat with a second full page and use the middle figure in the converter, because dialogue and lists lower the average.',
    },
    {
      q: 'Why does my document show more pages than the estimate?',
      a: 'Headings, blank lines, block quotes, tables and short dialogue lines consume vertical space without adding many words. Check the formatted file itself when a marker sets a page limit, and use the estimate only for planning.',
    },
    {
      q: 'Should you follow a word limit or a page limit?',
      a: 'Follow the limit your brief states. When it states both, meet both: format the document exactly as required, count the words, and then check the page total before you submit.',
    },
  ],
  'guide-novel-word-count': [
    {
      q: 'How many words should a first novel be?',
      a: 'Aim inside the range for your genre rather than at one universal number. Boston Public Library lists general novels at 50,000–110,000 words and young-adult novels at 50,000–80,000, so check the publishers you plan to approach before you cut or expand.',
    },
    {
      q: 'Is 50,000 words a novel?',
      a: 'Yes. The Hugo categories define a novel as 40,000 words or more, and 50,000 sits at the low end of the general-novel planning range. Some genres expect far more, so a 50,000-word science-fiction draft may still feel short to its market.',
    },
    {
      q: 'How many words are in a short story?',
      a: 'Under 7,500 words in the Hugo categories. A story of 7,500 to under 17,500 words is a novelette there, while individual magazines and contests set their own submission limits that you must check separately.',
    },
    {
      q: 'How many words is a novella?',
      a: 'The Hugo categories place a novella at 17,500 to under 40,000 words. Publishing guides sometimes use a broader planning range, so name the definition you mean when a contest, publisher or course sets the boundary.',
    },
    {
      q: 'How many words should a chapter be?',
      a: 'No fixed chapter length applies. Divide your target by your planned chapter count for a working average: an 80,000-word novel in 20 chapters averages 4,000 words a chapter, and individual chapters can vary around that figure.',
    },
    {
      q: 'How many manuscript pages is an 80,000-word novel?',
      a: 'About 320 double-spaced manuscript pages at 250 words per page. Printed pages differ because trim size, type and margins change after typesetting, so use 320 only for manuscript planning.',
    },
    {
      q: 'How long does drafting a novel take at 1,000 words a day?',
      a: 'An 80,000-word draft takes 80 writing days at 1,000 words a day, before revision. At 500 words a day it takes 160 writing days, and missed days extend the calendar time without changing the arithmetic.',
    },
    {
      q: 'What should you do if your novel runs too long?',
      a: 'Cut repeated scenes, merge characters, and remove subplots that do not change the ending before you trim sentences. Recount after each structural cut, because removing one 4,000-word chapter moves the total more than polishing dialogue.',
    },
    {
      q: 'What should you do if your novel runs too short?',
      a: 'Add pressure, consequences or a subplot that changes the main outcome, rather than stretching descriptions. If the story completes cleanly below your genre range, consider whether you have written a novella instead.',
    },
  ],
  'guide-write-1000-words': [
    {
      q: 'How long does it take to write 1,000 words?',
      a: 'Typing alone takes about 19 minutes at 52 words per minute. Drafting takes longer: 40 minutes at 25 finished words per minute, about 67 minutes at 15, and 100 minutes at 10, before a separate revision pass.',
    },
    {
      q: 'Can you write 1,000 words in 30 minutes?',
      a: 'You can when you know the material and draft at about 33 finished words per minute or faster. Outline first, keep source notes open, and leave sentence-level fixes for revision so pauses do not consume the half hour.',
    },
    {
      q: 'How many words can you write in an hour?',
      a: 'At the calculator paces, one hour gives 600 words at 10 finished words per minute, 900 at 15, 1,500 at 25 and 2,400 at 40. Measure your own finished pace over several sessions instead of copying a typing-test score.',
    },
    {
      q: 'What is the average typing speed?',
      a: 'Researchers from Aalto University and the University of Cambridge reported an average of 52 words per minute from 168,000 volunteers transcribing randomised sentences. Volunteers chose the test, so treat 52 as a study average, not a promise for every writer.',
    },
    {
      q: 'Why does drafting take longer than typing?',
      a: 'You choose claims, order paragraphs, check facts and repair sentences while you draft. Those decisions create pauses that a transcription test does not measure, which is why finished words per minute sits below raw typing speed.',
    },
    {
      q: 'How long does it take to write 2,000 words?',
      a: 'Double the 1,000-word time at the same pace: about 80 minutes at 25 finished words per minute, or about 3 hours 20 minutes at 10. Longer pieces can slow further when structure and sources need more checking.',
    },
    {
      q: 'How long does it take to write 500 words?',
      a: 'About 20 minutes at 25 finished words per minute, about 33 minutes at 15, and 50 minutes at 10. A short piece with a fixed format, such as a cover letter, can take longer per word because every sentence carries more weight.',
    },
    {
      q: 'How do you measure your writing pace?',
      a: 'Time a drafting session, count only the words that remain at the end, and divide by the minutes you worked. Repeat on three different tasks; use the slowest pace for unfamiliar or research-heavy writing.',
    },
    {
      q: 'How can you write faster without lowering quality?',
      a: 'Separate drafting from revising, outline paragraph jobs before you start, and park fact checks in a list instead of stopping mid-sentence. Then revise once with the full draft visible, which protects quality better than polishing each line as you type.',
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
      a: 'Most single emoji count as 2 characters here, because the counter measures the text units your browser stores. Emoji with skin tones or joined symbols count more — a thumbs-up with a skin tone counts as 4. X weights emoji as 2, so leave a small margin when you post at the limit.',
    },
    {
      q: 'Can I check an Instagram bio with this counter?',
      a: 'Yes. Paste your bio text and watch the "with spaces" count — Instagram bios allow 150 characters. Captions allow 2,200. The character limits guide lists every platform\u2019s limits.',
    },
    {
      q: 'Why does another tool show a different character count?',
      a: 'Mostly because of spaces and emoji. Some tools count without spaces, some count each emoji as 1, and X weights emoji and CJK characters as 2. This counter shows both with-spaces and without-spaces counts, and counts emoji as 2, so compare the same number.',
    },
    {
      q: 'How many characters is a LinkedIn headline?',
      a: 'A LinkedIn headline holds 220 characters in the profile editor. LinkedIn does not state the figure in public help, so confirm it against the counter in your own editor when you draft at the edge.',
    },
    {
      q: 'Do line breaks count as characters?',
      a: 'Yes. A line break adds to the with-spaces count, and blank lines add more. A bio drafted with line breaks can overflow even when the same words on one line would fit.',
    },
    {
      q: 'Can I count characters in a title or meta description?',
      a: 'Yes. Paste the title or description and read the with-spaces count. Google sets no fixed limit for either; roughly 60 characters of title and 160 of description display before trimming, so front-load the important words.',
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
    {
      q: 'Why does Title Case leave some words lowercase?',
      a: 'Small words such as the, and, of and with stay lowercase unless they open or close the title. Style guides differ on longer prepositions, so adjust those few words to match the guide you follow.',
    },
    {
      q: 'Does the converter change numbers or links?',
      a: 'Numbers pass through unchanged. Letters inside web and email addresses are converted like any other text, which can break a case-sensitive link, so convert headings and labels rather than documents full of URLs.',
    },
    {
      q: 'Which case should I use for headings?',
      a: 'Use Title Case for book, article and page titles, Sentence case for document and interface headings, and Capitalized Words for short labels. Pick one style per document and apply it everywhere.',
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
    {
      q: 'How many pages is 500 words?',
      a: '500 words make about two double-spaced pages or one single-spaced page at the standard figures. Dialogue, headings and lists take more space, so a formatted document can run longer.',
    },
    {
      q: 'How many pages is 2,000 words?',
      a: '2,000 words make about eight double-spaced pages or four single-spaced pages. At 1,500 words you get about six double-spaced pages, and at 3,000 words about twelve.',
    },
    {
      q: 'How many words is 5 pages?',
      a: 'Five double-spaced pages hold about 1,250 words, and five single-spaced pages about 2,500 words. Use the pages-to-words mode above and change the words-per-page figure if your formatting differs.',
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
    {
      q: 'Why do decimals and abbreviations raise my sentence count?',
      a: 'The counter splits on every full stop, so 3.5, Mr. and p.m. each look like a sentence end. Read the count as a ceiling when your text carries many decimals, titles or links.',
    },
    {
      q: 'How many sentences is a paragraph?',
      a: 'There is no fixed number. Many essay paragraphs run three to eight sentences, while online writing often uses fewer. Judge the paragraph by whether it holds one idea, then check its length.',
    },
    {
      q: 'Does a heading count as a sentence?',
      a: 'Text with words but no ending mark counts as one sentence here, so a pasted heading adds one. Paste body text on its own when you judge the sentence length of an essay or article.',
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
      a: 'No — every non-empty line counts as one paragraph here, so a single line break starts a new count and blank lines add nothing. If your count looks high, check for wrapped lines copied from a PDF; if it looks low, check for paragraphs separated by indentation instead of line breaks.',
    },
    {
      q: 'Can a paragraph be one sentence long?',
      a: 'Yes. A single-sentence paragraph is fine for emphasis, and it is common online. What matters is that the paragraph holds one idea — a one-sentence paragraph that does that reads fine, and a 300-word paragraph that does that reads fine too.',
    },
    {
      q: 'Why does another tool show a different paragraph count?',
      a: 'Mostly because of line breaks and indentation. This counter counts non-empty lines only, so wrapped lines copied from a PDF inflate the count, while paragraphs separated by indentation instead of line breaks deflate it. Fix the line breaks in your paste and count again for a consistent result.',
    },
    {
      q: 'Do headings and bullet points count as paragraphs?',
      a: 'Yes. Any non-empty line counts, so a heading on its own line and each bullet point add one. Paste body text without headings or lists when you want the paragraph count of the prose alone.',
    },
    {
      q: 'Why does text copied from a PDF count too many paragraphs?',
      a: 'PDF copying often breaks every printed line, and each broken line counts here. Join wrapped lines back into paragraphs, then count again for a figure that matches your document.',
    },
    {
      q: 'How many paragraphs is a 1,000-word essay?',
      a: 'At 100 to 200 words per paragraph, a 1,000-word essay holds roughly five to ten paragraphs. A five-paragraph structure suits short essays; longer work needs more, smaller sections.',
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
    {
      q: 'How long does it take to read 1,000 words?',
      a: 'About 4 minutes 12 seconds at the average silent reading speed of 238 words per minute. Speaking the same 1,000 words at 150 words per minute takes about 6 minutes 40 seconds.',
    },
    {
      q: 'How long does it take to read 500 words?',
      a: 'About 2 minutes 6 seconds at 238 words per minute. A 750-word script spoken at 150 words per minute runs about five minutes, which suits a five-minute speaking slot.',
    },
    {
      q: 'Can I use my own reading speed?',
      a: 'Yes. Time yourself reading a passage, divide its words by your minutes, and enter that speed as a custom rate. Your measured speed beats any average for planning your own reading.',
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
    {
      q: 'Why are hyphenated words split in the list?',
      a: 'Frequency counting treats hyphens as separators, so well-known appears as well and known, even though the word counter counts it as one word. The ranking maps your vocabulary rather than recounting your words.',
    },
    {
      q: 'Does the counter work for Urdu, Arabic or Chinese text?',
      a: 'No. Only letters a to z and digits form entries, so Urdu, Arabic and Chinese text return an empty list. Use the word counter for their word or character counts instead.',
    },
    {
      q: 'How do I find a word I overuse?',
      a: 'Paste your draft and read the top entries with stopwords excluded. A crutch word near the top, ahead of your subject terms, is the one to cut or vary in revision.',
    },
  ],
  'guide-resume-word-count': [
    {
      q: 'How many words should a resume be?',
      a: 'Plan on about 400–600 words for one page and roughly double for two pages, then judge the formatted page. CareerOneStop advises limiting a resume to one or two pages, so relevance and readability decide where you land.',
    },
    {
      q: 'How many words should a cover letter be?',
      a: 'Plan on about 250–400 words. CareerOneStop says a cover letter should normally be one page, be customised for the position, and avoid repeating the resume, so cut any paragraph that only restates your job history.',
    },
    {
      q: 'Should a resume be one page or two?',
      a: 'Use one page when your relevant proof fits without crowding. Use two when recent, relevant results need the space; CareerOneStop gives one or two pages as the limit, not one page for every applicant.',
    },
    {
      q: 'Do headings and bullets count in a resume word count?',
      a: 'Yes, when you paste the full resume into the counter. Count everything for a length check, because headings, dates and bullets all consume page space even though an employer judges the page rather than the total.',
    },
    {
      q: 'What should you cut from a long resume?',
      a: 'Cut repeated claims, old duties that do not support the target role, and phrases that name responsibility without a result. Keep quantified outcomes and recent relevant work, then recount and inspect the page again.',
    },
    {
      q: 'What should you add to a short resume?',
      a: 'Add specific results, tools, scope and relevant projects rather than adjectives. A bullet that states what changed, for whom, and by how much adds useful words; a longer summary usually does not.',
    },
    {
      q: 'Should you copy keywords from the job posting?',
      a: "Use the posting's exact terms only where they truthfully describe your experience. CareerOneStop advises matching keywords from the posting, but invented skills create a problem at interview and can mislead screening software and readers alike.",
    },
    {
      q: 'Does the address block count in a cover letter?',
      a: 'Count it for page fit, but compare the letter body with the 250–400-word planning range. Addresses, dates and sign-offs take lines on the page, yet they do not carry your argument for the role.',
    },
    {
      q: 'How do you check resume length before sending?',
      a: 'Paste the text into the counter, note the total, then open the formatted file and check page count, margins and font size. Send the version that stays readable at normal size, not the version with the smallest type.',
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
