/**
 * Prerender: renders every route to a static HTML file in dist/.
 *
 * Run as part of `npm run build` with the tsx loader so the TS page data
 * can be imported:
 *   node --import tsx scripts/prerender.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PAGES, PAGE_FAQS, HOWTO_STEPS, HOWTO_NAME } from '../src/data/pages.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const SITE_URL = 'https://justwordcount.com';

const { render } = await import(
  pathToFileURL(join(root, 'dist-server/entry-server.js')).href
);

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const TOOL_ROUTES = new Set([
  'home',
  'character-counter',
  'case-converter',
  'tool-words-to-pages',
  'tool-sentence-counter',
  'tool-paragraph-counter',
  'tool-reading-time',
  'tool-word-frequency',
]);

// Honest page dates matching public/sitemap.xml lastmod: most content
// pages were last changed 2026-12-14, about/contact 2026-12-15, and the
// pages expanded on 2026-12-21 (four legal pages, character counter,
// character limits) carry that date. Move a date only when that page's
// content actually changes, and keep the sitemap lastmod in step.
const PAGE_DATES = {
  about: '2026-12-15',
  contact: '2026-12-15',
  privacy: '2026-12-21',
  terms: '2026-12-21',
  disclaimer: '2026-12-21',
  'cookie-policy': '2026-12-21',
  'character-counter': '2026-12-21',
  'guide-character-limits': '2026-12-21',
};

function webPageJsonLd(meta, canonical) {
  const pageDate = PAGE_DATES[meta.route] ?? '2026-12-14';
  const type =
    meta.route === 'about'
      ? 'AboutPage'
      : meta.route === 'contact'
        ? 'ContactPage'
        : 'WebPage';
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: meta.title,
    url: canonical,
    description: meta.description,
    datePublished: pageDate,
    dateModified: pageDate,
    isPartOf: { '@type': 'WebSite', name: 'JustWordCount', url: `${SITE_URL}/` },
  };
}

function webAppJsonLd(meta, canonical) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: meta.h1,
    url: canonical,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: meta.description,
  };
}

function faqJsonLd(route) {
  const faqs = PAGE_FAQS[route];
  if (!faqs) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JustWordCount',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    email: 'support@justwordcount.com',
    telephone: '+92-305-5728945',
    founder: { '@type': 'Person', name: 'Muhammad Mansoor Haidar' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'H3, Johar Town',
      addressLocality: 'Lahore',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@justwordcount.com',
      telephone: '+92-305-5728945',
      areaServed: 'PK',
      availableLanguage: ['en', 'ur'],
    },
  };
}

function breadcrumbJsonLd(meta) {
  if (meta.route === 'home') return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: meta.h1,
        item: `${SITE_URL}/${meta.path}`,
      },
    ],
  };
}

function howToJsonLd(route) {
  const steps = HOWTO_STEPS[route];
  if (!steps) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: HOWTO_NAME[route],
    step: steps.map((s) => ({
      '@type': 'HowToStep',
      name: s.name,
      text: s.text,
    })),
  };
}

function buildHead(meta) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = `${SITE_URL}/${meta.path}`;
  const ogImage = `${SITE_URL}/og-image.png`;
  const ogImageAlt = 'JustWordCount — free word counter, character counter and case converter';
  const schemas = [webPageJsonLd(meta, canonical)];
  if (TOOL_ROUTES.has(meta.route)) schemas.push(webAppJsonLd(meta, canonical));
  if (
    ['home', 'about', 'contact', 'privacy', 'terms', 'disclaimer', 'cookie-policy'].includes(meta.route)
  )
    schemas.push(organizationJsonLd());
  const breadcrumb = breadcrumbJsonLd(meta);
  if (breadcrumb) schemas.push(breadcrumb);
  const howTo = howToJsonLd(meta.route);
  if (howTo) schemas.push(howTo);
  const faq = faqJsonLd(meta.route);
  if (faq) schemas.push(faq);
  const jsonLd = schemas
    .map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s)}</script>`,
    )
    .join('\n    ');
  return `<title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />
    ${jsonLd}`;
}

const routes = Object.values(PAGES);
for (const meta of routes) {
  const depth = meta.path === '' ? 0 : 1;
  const html = render(meta.route);
  let page = template
    .replace('<!--head-->', buildHead(meta))
    .replace('<!--app-html-->', html);
  if (depth === 1) {
    // Nested pages must reach assets one level up.
    page = page
      .split('./assets/')
      .join('../assets/')
      .split('./favicon.svg')
      .join('../favicon.svg')
      .split('./favicon-32x32.png')
      .join('../favicon-32x32.png')
      .split('./favicon-16x16.png')
      .join('../favicon-16x16.png')
      .split('./favicon.ico')
      .join('../favicon.ico')
      .split('./apple-touch-icon.png')
      .join('../apple-touch-icon.png')
      .split('./site.webmanifest')
      .join('../site.webmanifest')
      .split('./fonts/')
      .join('../fonts/');
  }
  const outDir = join(dist, meta.path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), page);
  console.log(`prerendered /${meta.path} (${page.length} bytes)`);
}
