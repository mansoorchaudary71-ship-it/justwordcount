# Word Counter — free online word, character & case tools

Free, pure client-side word counter, character counter and case converter.
No sign-up, no backend, no ads. Google Analytics loads only after a visitor
accepts the consent banner. Your counted text never leaves the browser.

## Pages (v2 — Ronin-style redesign, 2026-12-08)

| Route | Targets |
| --- | --- |
| `/` | word counter, word counter online free |
| `/character-counter/` | character counter |
| `/case-converter/` | case converter |
| `/essay-word-count/` | how to count words for an essay, essay word count, IELTS word count |
| `/character-limits/` | character limits X / LinkedIn / Instagram / YouTube / TikTok |
| `/about/` | about JustWordCount |
| `/privacy-policy/` | privacy policy |
| `/contact/` | contact (mailto form, no backend) |
| `/terms/` | terms of service |

Design: Ronin.pk language — Inter + Public Sans, royal blue #1E51EE,
deep navy #021685, periwinkle #C5D3FF → #1E51EE gradient, white 20px-radius
cards on a #F0F0F0 canvas. See
`~/workspace/word-counter-v2-ronin-seo-report-2026-12-08.md` for the full
v2 report, including the Ronin evidence and what was deliberately left out.

## Develop

Node 20 required.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # node:test, counting-logic unit tests
npm run build    # tsc + vite build + SSR + prerender -> dist/
```

## Deploy

`dist/` is a fully static site (prerendered HTML + one JS bundle + CSS).
It works on GitHub Pages, Cloudflare Pages, Netlify or any static host.

**Domain: justwordcount.com** (bought 2026-12-08). The sitemap, robots.txt,
canonical tags and OG URLs all point at it. To change the domain later,
update `SITE_URL` in `scripts/prerender.mjs` plus `public/sitemap.xml` and
`public/robots.txt`, then rebuild.

## Counting rules

Documented in `src/lib/count.ts` and tested in `src/lib/count.test.ts`:

- A word is a run of non-whitespace characters. Hyphenated words count as
  one word; numbers count as words. Extra spaces/tabs/blank lines never
  inflate the count.
- Characters with spaces = every character; without spaces = whitespace
  stripped.
- Sentences end on `.` `!` `?`. Text with no terminator counts as 1 sentence.
  Abbreviations ("Mr.") are not special-cased.
- Paragraphs = non-empty lines.
- Reading time: 238 words/min. Speaking time: 150 words/min.

## Case conversion

UPPERCASE, lowercase, Title Case (small words stay lowercase unless first or
last), Sentence case, Capitalized Words (every word capitalised).

## Stack

Vite 6 + React 19 + Tailwind CSS 4. No runtime dependencies beyond React.
