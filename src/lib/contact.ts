import { CONTACT_EMAIL } from '../data/pages';

export interface ContactMessage {
  name?: string;
  email?: string;
  subject?: string;
  message: string;
}

/**
 * Build the mailto: link the contact form opens. There is no backend, so
 * sending means opening the visitor's own mail app with the message
 * addressed to support@justwordcount.com — nothing is sent until the
 * visitor presses Send in their own app.
 */
export function buildMailto({ name, email, subject, message }: ContactMessage): string {
  const lines: string[] = [];
  if (name && name.trim() !== '') lines.push(`Name: ${name.trim()}`);
  if (email && email.trim() !== '') lines.push(`Email: ${email.trim()}`);
  lines.push('', message.trim());
  const params = new URLSearchParams({
    subject: subject && subject.trim() !== '' ? subject.trim() : 'JustWordCount contact',
    body: lines.join('\n'),
  });
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
}
