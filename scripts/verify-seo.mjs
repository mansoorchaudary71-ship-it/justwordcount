// Full on-page + technical SEO verification against built dist/.
// Usage: node scripts/verify-seo.mjs dist
// Exit 0 = all checks pass; prints FAIL lines otherwise.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PAGES, PAGE_FAQS, HOWTO_STEPS, HOWTO_NAME } from '../src/data/pages.ts';

const dist = process.argv[2];
const SITE = 'https://justwordcount.com';
let failures = 0;
let checks = 0;
function check(ok, label) {
  checks++;
  if (!ok) {
    failures++;
    console.log(`FAIL: ${label}`);
  }
}

const routes = Object.values(PAGES);
const files = {
  home: 'index.html',
  'character-counter': 'character-counter/index.html',
  'case-converter': 'case-converter/index.html',
  about: 'about/index.html',
  privacy: 'privacy-policy/index.html',
  contact: 'contact/index.html',
  terms: 'terms/index.html',
  disclaimer: 'disclaimer/index.html',
  'cookie-policy': 'cookie-policy/index.html',
  'guide-essay-word-count': 'essay-word-count/index.html',
  'guide-character-limits': 'character-limits/index.html',
  'guide-words-per-page': 'how-many-words-per-page/index.html',
  'guide-novel-word-count': 'how-many-words-in-a-novel/index.html',
  'guide-write-1000-words': 'how-long-to-write-1000-words/index.html',
  'tool-words-to-pages': 'words-to-pages/index.html',
  'tool-sentence-counter': 'sentence-counter/index.html',
  'tool-paragraph-counter': 'paragraph-counter/index.html',
  'tool-reading-time': 'reading-time-calculator/index.html',
  'tool-word-frequency': 'word-frequency-counter/index.html',
  'guide-resume-word-count': 'resume-word-count/index.html',
};

// Topic maps: primary keyword + semantic variants expected in H2s/body.
const TOPICS = {
  home: { primary: 'word counter', variants: ['character counter', 'reading time', 'count words'] },
  'character-counter': { primary: 'character counter', variants: ['characters with spaces', 'character limit', 'X', 'Instagram bio'] },
  'case-converter': { primary: 'case converter', variants: ['title case', 'uppercase', 'sentence case', 'capitalized words'] },
  'guide-essay-word-count': { primary: 'how to count words for an essay', variants: ['essay word count', 'IELTS', 'word count', '5-paragraph essay'] },
  'guide-character-limits': { primary: 'character limits', variants: ['Instagram bio', 'YouTube title', 'meta title'] },
  'guide-words-per-page': { primary: 'words per page', variants: ['double-spaced', 'single-spaced', 'words-per-page'] },
  'guide-novel-word-count': { primary: 'words in a novel', variants: ['novella', 'short story', 'words a day'] },
  'guide-write-1000-words': { primary: 'write 1,000 words', variants: ['writing session', 'words per minute', 'first draft'] },
  'tool-words-to-pages': { primary: 'words to pages', variants: ['pages to words', 'double-spaced', 'words per page'] },
  'tool-sentence-counter': { primary: 'sentence counter', variants: ['average sentence length', 'longest sentence', 'readability'] },
  'tool-paragraph-counter': { primary: 'paragraph counter', variants: ['count paragraphs', 'paragraph word counter', 'words per paragraph', 'average words per paragraph'] },
  'tool-reading-time': { primary: 'reading time calculator', variants: ['reading speed', 'words per minute', 'reading time', 'how long does it take to read'] },
  'tool-word-frequency': { primary: 'word frequency counter', variants: ['most common words', 'word frequency', 'frequency list', 'how often'] },
  'guide-resume-word-count': { primary: 'how many words in a resume', variants: ['resume word count', 'cover letter word count', 'how many words in a cover letter', 'one-page resume'] },
};
const SEO_ROUTES = Object.keys(TOPICS);

function decode(s) {
  return s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ').replace(/&mdash;/g, '—')
    .replace(/&#x27;/g, "'");
}
// Keyword matching: lowercase, hyphens and commas normalised away, so
// "words-to-pages" matches "words to pages" and "1,000" matches "1000".
function norm(s) {
  return s.toLowerCase().replace(/,/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
function textOf(html) {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

const titles = new Map();
const descs = new Map();
const h1s = new Map();
const allH2 = new Map();

for (const meta of routes) {
  const html = readFileSync(join(dist, files[meta.route]), 'utf8');
  const label = meta.route;
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';

  // --- head ---
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  check(title.length > 0 && title.length <= 60, `${label}: title ${title.length} chars (≤60)`);
  check(desc.length > 80 && desc.length <= 160, `${label}: description ${desc.length} chars (≤160)`);
  check(!titles.has(title), `${label}: duplicate title "${title}"`);
  titles.set(title, label);
  check(!descs.has(desc), `${label}: duplicate description`);
  descs.set(desc, label);

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? '';
  check(canonical === `${SITE}/${meta.path}`, `${label}: canonical ${canonical}`);
  for (const tag of ['og:type', 'og:url', 'og:title', 'og:description', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) {
    check(html.includes(`property="${tag}"`), `${label}: missing ${tag}`);
  }
  for (const tag of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    check(html.includes(`name="${tag}"`), `${label}: missing ${tag}`);
  }
  check(html.includes('og:image" content="https://justwordcount.com/og-image.png"'), `${label}: og:image URL`);
  check(!/fonts\.googleapis|fonts\.gstatic/.test(html), `${label}: Google Fonts reference in HTML`);

  // --- headings ---
  const h1matches = [...main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => textOf(m[1]));
  check(h1matches.length === 1, `${label}: ${h1matches.length} H1s (want 1)`);
  if (h1matches.length === 1) {
    check(h1matches[0] === meta.h1, `${label}: H1 text "${h1matches[0]}" != "${meta.h1}"`);
    check(!h1s.has(h1matches[0]), `${label}: duplicate H1 "${h1matches[0]}"`);
    h1s.set(h1matches[0], label);
  }
  // Heading hierarchy: sequence of h1..h6 inside main must never skip a level.
  const levels = [...main.matchAll(/<h([1-6])[^>]*>/g)].map((m) => Number(m[1]));
  let prev = 0;
  let hierarchyOk = true;
  for (const lv of levels) {
    if (prev > 0 && lv > prev + 1) hierarchyOk = false;
    prev = lv;
  }
  check(hierarchyOk, `${label}: heading hierarchy skips a level (${levels.join(',')})`);
  // H2 uniqueness site-wide (visible H2s, excluding tool-UI sections).
  // Tool-UI sections repeat on every page that embeds the tool, so they
  // are exempt — the check is for duplicate *content* headings.
  const sections = [...main.matchAll(/<section[^>]*>([\s\S]*?)<\/section>/g)];
  for (const s of sections) {
    const full = s[0];
    if (/aria-labelledby="(density|limits|breakdown|readability)-heading"/.test(full)) continue;
    const h2 = full.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
    if (!h2) continue;
    const t = textOf(h2[1]);
    if (allH2.has(t)) {
      check(false, `duplicate H2 "${t}" on ${allH2.get(t)} and ${label}`);
    } else allH2.set(t, label);
  }

  // --- JSON-LD ---
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const schemas = [];
  for (const b of ldBlocks) {
    try {
      schemas.push(JSON.parse(b[1]));
    } catch {
      check(false, `${label}: JSON-LD block does not parse`);
    }
  }
  const types = schemas.map((s) => s['@type']);
  check(types.includes('WebApplication'), `${label}: missing WebApplication schema`);
  if (meta.route === 'home') check(types.includes('Organization'), 'home: missing Organization schema');
  if (meta.route !== 'home') {
    check(types.includes('BreadcrumbList'), `${label}: missing BreadcrumbList schema`);
    const bc = schemas.find((s) => s['@type'] === 'BreadcrumbList');
    if (bc) {
      check(bc.itemListElement?.length === 2, `${label}: BreadcrumbList has ${bc.itemListElement?.length} items (want 2)`);
      check(bc.itemListElement?.[1]?.name === meta.h1, `${label}: breadcrumb item 2 name mismatch`);
      check(bc.itemListElement?.[1]?.item === `${SITE}/${meta.path}`, `${label}: breadcrumb item 2 URL mismatch`);
    }
    // Visible breadcrumb mirrors the schema.
    const crumb = main.match(/<nav aria-label="Breadcrumb"[^>]*>([\s\S]*?)<\/nav>/);
    check(!!crumb, `${label}: no visible breadcrumb`);
    if (crumb) {
      check(textOf(crumb[1]).includes('Home'), `${label}: breadcrumb missing Home`);
      check(textOf(crumb[1]).includes(meta.h1), `${label}: breadcrumb missing page name`);
    }
  } else {
    check(!types.includes('BreadcrumbList'), 'home: BreadcrumbList should be absent');
    check(!main.includes('aria-label="Breadcrumb"'), 'home: visible breadcrumb should be absent');
  }
  if (SEO_ROUTES.includes(meta.route)) {
    check(types.includes('FAQPage'), `${label}: missing FAQPage schema`);
    const faq = schemas.find((s) => s['@type'] === 'FAQPage');
    if (faq) {
      const expected = PAGE_FAQS[meta.route]?.length ?? 0;
      check(faq.mainEntity?.length === expected, `${label}: FAQPage has ${faq.mainEntity?.length} Qs, data has ${expected}`);
      check(expected >= 4, `${label}: fewer than 4 FAQs (${expected})`);
      // Visible FAQ section shows the same questions.
      const faqSection = main.match(/<section aria-labelledby="faq-heading"[^>]*>([\s\S]*?)<\/section>/);
      check(!!faqSection, `${label}: no visible FAQ section`);
      if (faqSection) {
        for (const q of PAGE_FAQS[meta.route] ?? []) {
          check(textOf(faqSection[1]).includes(q.q), `${label}: FAQ question not visible: "${q.q.slice(0, 40)}..."`);
        }
      }
    }
  }
  if (HOWTO_STEPS[meta.route]) {
    check(types.includes('HowTo'), `${label}: missing HowTo schema`);
    const howTo = schemas.find((s) => s['@type'] === 'HowTo');
    if (howTo) {
      check(howTo.name === HOWTO_NAME[meta.route], `${label}: HowTo name mismatch`);
      check(howTo.step?.length === HOWTO_STEPS[meta.route].length, `${label}: HowTo step count mismatch`);
      // Visible <ol> steps match the schema steps.
      const ol = main.match(/<ol class="list-decimal[^"]*">([\s\S]*?)<\/ol>/);
      check(!!ol, `${label}: no visible HowTo <ol>`);
      if (ol) {
        for (const st of HOWTO_STEPS[meta.route]) {
          check(textOf(ol[1]).includes(st.name) && textOf(ol[1]).includes(st.text), `${label}: HowTo step not visible: "${st.name}"`);
        }
      }
    }
  }

  // --- keyword placement (SEO pages) ---
  if (SEO_ROUTES.includes(meta.route)) {
    const t = TOPICS[meta.route];
    const intro = main.match(/<p class="mt-3 max-w-3xl text-lg[^"]*">([\s\S]*?)<\/p>/)?.[1] ?? '';
    const introText = norm(textOf(intro));
    check(norm(title).includes(norm(t.primary)), `${label}: primary keyword missing from title`);
    check(norm(desc).includes(norm(t.primary)), `${label}: primary keyword missing from description`);
    check(norm(h1matches[0] ?? '').includes(norm(t.primary)), `${label}: primary keyword missing from H1`);
    check(introText.includes(norm(t.primary)), `${label}: primary keyword missing from first paragraph`);
    const bodyText = norm(textOf(main));
    const variantHits = t.variants.filter((v) => bodyText.includes(norm(v))).length;
    check(variantHits >= 2, `${label}: only ${variantHits}/${t.variants.length} semantic variants in body`);

    // --- in-body internal links (excluding nav/footer/RelatedLinks/tool UI) ---
    const mainNoRelated = main.replace(/<section aria-labelledby="more-heading"[\s\S]*?<\/section>/, '');
    const links = [...mainNoRelated.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const internal = new Set();
    for (const l of links) {
      const href = l[1];
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:')) continue;
      // Resolve relative href against this page's depth.
      const target = href.replace(/^\.\.\//, '').replace(/^\.\//, '').replace(/\/$/, '');
      if (target === '' || target === 'index.html') internal.add('home');
      else internal.add(target);
    }
    internal.delete(meta.path.replace(/\/$/, ''));
    check(internal.size >= 2, `${label}: only ${internal.size} distinct in-body internal link target(s): ${[...internal].join(', ')}`);
  }

  // --- images ---
  const imgs = [...html.matchAll(/<img[^>]*>/g)];
  for (const img of imgs) {
    check(/alt="[^"]+"/.test(img[0]), `${label}: <img> without alt: ${img[0].slice(0, 80)}`);
  }
}

// --- site-wide ---
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(sitemapUrls.length === 20, `sitemap has ${sitemapUrls.length} URLs (want 20)`);
const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
check(lastmods.length === 20, `sitemap has ${lastmods.length} lastmod entries (want 20)`);
for (const meta of routes) {
  check(sitemapUrls.includes(`${SITE}/${meta.path}`), `sitemap missing ${SITE}/${meta.path}`);
}
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
check(/User-agent: \*/.test(robots) && /Allow: \//.test(robots), 'robots.txt does not allow all crawling');
check(robots.includes('Sitemap: https://justwordcount.com/sitemap.xml'), 'robots.txt missing sitemap reference');

// GSC verification file byte-identical to v7.
const gscV8 = readFileSync(join(dist, 'google8cfd5be562aa10bc.html'), 'utf8');
const gscV7 = readFileSync(join(process.cwd(), '..', 'word-counter-site-v7', 'public', 'google8cfd5be562aa10bc.html'), 'utf8');
check(gscV8 === gscV7, 'GSC verification file differs from v7');

// No Google Fonts anywhere in dist.
import { execSync } from 'node:child_process';
try {
  const hits = execSync(`grep -rIl "fonts.googleapis\\|fonts.gstatic" "${dist}" || true`, { encoding: 'utf8' }).trim();
  check(hits === '', `Google Fonts references in dist: ${hits}`);
} catch { /* grep exit 1 = no matches, fine */ }

// Page weight.
console.log('\n--- PAGE WEIGHT (dist) ---');
for (const meta of routes) {
  const htmlSize = statSync(join(dist, files[meta.route])).size;
  console.log(`${meta.route}: html ${(htmlSize / 1024).toFixed(1)} KB`);
}
const jsFiles = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js'));
const cssFiles = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.css'));
for (const f of [...jsFiles, ...cssFiles]) {
  console.log(`assets/${f}: ${(statSync(join(dist, 'assets', f)).size / 1024).toFixed(1)} KB`);
}

console.log(`\n${checks - failures}/${checks} checks passed`);
if (failures > 0) process.exit(1);
console.log('ALL SEO CHECKS PASSED');
