import test from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, PAGE_FAQS } from '../data/pages';

test('every page has a title, description, h1 and intro', () => {
  for (const meta of Object.values(PAGES)) {
    assert.ok(meta.title.length > 10, `${meta.route}: title too short`);
    assert.ok(meta.title.length <= 70, `${meta.route}: title over 70 chars`);
    assert.ok(meta.description.length > 80, `${meta.route}: description too short`);
    assert.ok(meta.h1.length > 3, `${meta.route}: h1 missing`);
    assert.ok(meta.intro.length > 40, `${meta.route}: intro too short`);
  }
});

test('page paths are unique and canonical-safe', () => {
  const paths = Object.values(PAGES).map((m) => m.path);
  assert.equal(new Set(paths).size, paths.length, 'duplicate page path');
  for (const p of paths) {
    assert.match(p, /^([a-z0-9-]+\/)?$/, `${p}: bad path`);
  }
});

test('every FAQPage set matches visible questions (no empty sets)', () => {
  for (const [route, faqs] of Object.entries(PAGE_FAQS)) {
    assert.ok(faqs.length >= 3, `${route}: fewer than 3 FAQs`);
    for (const f of faqs) {
      assert.ok(f.q.endsWith('?'), `${route}: question without ? — ${f.q}`);
      assert.ok(f.a.length > 20, `${route}: answer too short`);
    }
  }
});
