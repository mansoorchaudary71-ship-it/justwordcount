// Measure "real body content" per prerendered page:
//   - hero intro paragraph
//   - text inside <section> blocks EXCEPT the RelatedLinks section
//     (id="more-heading") — tool UI is not inside a <section>, so it
//     is excluded automatically; header/footer/nav are outside <main>.
//   - bottom link paragraphs (<p class="mt-4|mt-8 ..."> outside sections)
// Also reports: H2 list per page, title/description lengths, FAQPage
// presence, Google Fonts references, duplicate H2s site-wide.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2];
const pages = [
  { route: 'home', file: 'index.html' },
  { route: 'character-counter', file: 'character-counter/index.html' },
  { route: 'case-converter', file: 'case-converter/index.html' },
  { route: 'about', file: 'about/index.html' },
  { route: 'privacy', file: 'privacy-policy/index.html' },
  { route: 'contact', file: 'contact/index.html' },
  { route: 'terms', file: 'terms/index.html' },
  { route: 'guide-essay-word-count', file: 'essay-word-count/index.html' },
  { route: 'guide-character-limits', file: 'character-limits/index.html' },
  { route: 'guide-words-per-page', file: 'how-many-words-per-page/index.html' },
  { route: 'guide-novel-word-count', file: 'how-many-words-in-a-novel/index.html' },
  { route: 'guide-write-1000-words', file: 'how-long-to-write-1000-words/index.html' },
  { route: 'tool-words-to-pages', file: 'words-to-pages/index.html' },
  { route: 'tool-sentence-counter', file: 'sentence-counter/index.html' },
  { route: 'tool-paragraph-counter', file: 'paragraph-counter/index.html' },
  { route: 'tool-reading-time', file: 'reading-time-calculator/index.html' },
  { route: 'tool-word-frequency', file: 'word-frequency-counter/index.html' },
  { route: 'guide-resume-word-count', file: 'resume-word-count/index.html' },
];

function decode(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&rsquo;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&#x27;/g, "'");
}

function textOf(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function wordCount(text) {
  return text === '' ? 0 : text.split(/\s+/).length;
}

const allH2 = new Map(); // h2 text -> [routes]
const rows = [];

for (const p of pages) {
  const html = readFileSync(join(dist, p.file), 'utf8');
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const hasFaqSchema = html.includes('"@type":"FAQPage"');
  const faqCount = (html.match(/"@type":"Question"/g) ?? []).length;
  const googleFonts = /fonts\.googleapis|fonts\.gstatic/.test(html);

  // Hero intro: <p class="mt-3 max-w-3xl text-lg ...">
  const intro = main.match(
    /<p class="mt-3 max-w-3xl text-lg[^"]*">([\s\S]*?)<\/p>/,
  );
  let body = intro ? textOf(intro[1]) : '';

  // Sections except RelatedLinks (id="more-heading") and tool-UI
  // sections (density/limits/breakdown/readability headings inside the
  // tools). Tool UI repeats on every page that embeds the tool, so it is
  // excluded from body counts and the duplicate-H2 check, like the
  // verify-seo.mjs audit does.
  const sections = [...main.matchAll(/<section[^>]*>([\s\S]*?)<\/section>/g)];
  const h2s = [];
  for (const s of sections) {
    const full = s[0];
    if (/id="more-heading"|aria-labelledby="(density|limits|breakdown|readability)-heading"/.test(full)) continue;
    const h2 = full.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
    if (h2) {
      const t = textOf(h2[1]);
      h2s.push(t);
      if (!allH2.has(t)) allH2.set(t, []);
      allH2.get(t).push(p.route);
    }
    body += ' ' + textOf(s[1]);
  }

  // Bottom link paragraphs outside sections: <p class="mt-4 ..."> and
  // <p class="mt-8 ..."> that are direct children of main.
  const loose = [...main.matchAll(/<p class="mt-(?:4|8) text-sm[^"]*">([\s\S]*?)<\/p>/g)];
  for (const l of loose) body += ' ' + textOf(l[1]);

  rows.push({
    route: p.route,
    bodyWords: wordCount(body.trim()),
    h2s,
    h2Count: h2s.length,
    titleLen: decode(title).length,
    descLen: decode(desc).length,
    faqSchema: hasFaqSchema,
    faqCount,
    googleFonts,
  });
}

console.log(JSON.stringify({ pages: rows, dist }, null, 2));
console.log('\n--- DUPLICATE H2s ---');
let dups = 0;
for (const [h2, routes] of allH2) {
  if (routes.length > 1) {
    dups++;
    console.log(`DUP "${h2}" on: ${routes.join(', ')}`);
  }
}
console.log(dups === 0 ? 'none' : `${dups} duplicated H2 text(s)`);
console.log('\n--- SUMMARY ---');
for (const r of rows) {
  console.log(
    `${r.route}: body=${r.bodyWords} h2=${r.h2Count} title=${r.titleLen} desc=${r.descLen} faqSchema=${r.faqSchema} faqQ=${r.faqCount} gFonts=${r.googleFonts}`,
  );
}
