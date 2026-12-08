import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMailto } from './contact';
import { CONTACT_EMAIL } from '../data/pages';

test('mailto goes to the support address with subject and body', () => {
  const link = buildMailto({
    name: 'Ayesha',
    email: 'ayesha@example.com',
    subject: 'Bug report',
    message: 'The counter miscounts my essay.',
  });
  assert.ok(link.startsWith(`mailto:${CONTACT_EMAIL}?`));
  const url = new URL(link);
  assert.equal(url.searchParams.get('subject'), 'Bug report');
  const body = url.searchParams.get('body') ?? '';
  assert.ok(body.includes('Name: Ayesha'));
  assert.ok(body.includes('Email: ayesha@example.com'));
  assert.ok(body.includes('The counter miscounts my essay.'));
});

test('empty name/email/subject are skipped, default subject used', () => {
  const link = buildMailto({ message: 'Hello' });
  const url = new URL(link);
  assert.equal(url.searchParams.get('subject'), 'JustWordCount contact');
  assert.equal(url.searchParams.get('body'), '\nHello');
});

test('special characters in the message are encoded, not broken', () => {
  const link = buildMailto({
    subject: 'A & B?',
    message: 'Line one\nLine two & <tag>',
  });
  const url = new URL(link);
  assert.equal(url.searchParams.get('subject'), 'A & B?');
  assert.equal(
    url.searchParams.get('body'),
    '\nLine one\nLine two & <tag>',
  );
});
