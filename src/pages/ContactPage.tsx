import { useState } from 'react';
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, CONTACT_WHATSAPP, PAGE_FAQS, PAGES } from '../data/pages';
import FounderCard from '../components/FounderCard';
import { ContactIconButtons, EmailIcon } from '../components/ContactIcons';
import Faq from '../components/Faq';
import { buildMailto } from '../lib/contact';

const inputClass =
  'mt-1 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base leading-relaxed outline-none focus:border-royal focus:ring-2 focus:ring-peri-soft';

export default function ContactPage() {
  const meta = PAGES.contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General inquiry');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState('');

  const canSend = message.trim() !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) {
      setError('Please write a message first — the message box is empty.');
      return;
    }
    setError('');
    window.location.href = buildMailto({ name, email, subject, message });
    setOpened(true);
  };

  return (
    <>
      <h1 className="text-gradient text-4xl font-bold tracking-tight sm:text-5xl">
        {meta.h1}
      </h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body">
        {meta.intro}
      </p>
      <p className="mt-3 max-w-3xl text-sm text-muted">
        Last updated: 15 December 2026.
      </p>

      <FounderCard />

      <div className="mt-6 rounded-[20px] border border-line bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-display text-lg font-bold">
          How contact works here
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          This site has no backend and no contact database, so there is no
          form that sends a message to a server. Instead, the form below
          opens <strong>your own email app</strong> with a message addressed
          to{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 font-medium text-royal hover:text-navy hover:underline"
          >
            <EmailIcon />
            {CONTACT_EMAIL}
          </a>{' '}
          — nothing is sent until you press Send in your email app. Or skip
          the form and email us directly.
        </p>
        <p className="mt-4">
          <ContactIconButtons email={CONTACT_EMAIL} whatsapp={CONTACT_WHATSAPP} phoneTel={CONTACT_PHONE_TEL} phoneDisplay={CONTACT_PHONE_DISPLAY} />
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-[20px] border border-line bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-ink"
            >
              Your name <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoComplete="name"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-ink"
            >
              Your email <span className="font-normal text-muted">(optional, so we can reply)</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4">
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-ink"
          >
            Subject
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass}
          >
            <option>Counting issue</option>
            <option>Broken link or page</option>
            <option>Guide or limit correction</option>
            <option>Feature idea</option>
            <option>General inquiry</option>
          </select>
        </div>
        <div className="mt-4">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-ink"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError('');
            }}
            placeholder="Tell us what happened, or what you would like the tool to do…"
            rows={6}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'contact-message-error' : undefined}
            className={inputClass}
          />
          {error && (
            <p id="contact-message-error" role="alert" className="mt-2 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-royal px-6 py-3 text-sm font-semibold text-white hover:bg-royal-dark"
          >
            <EmailIcon />
            Open in my email app
          </button>
          {opened && (
            <p role="status" className="text-sm text-body">
              Thank you — your email app should have opened with the message
              ready to send. Press Send there and we will reply to the
              address you gave.
            </p>
          )}
        </div>
      </form>

      <div className="mt-6 rounded-[20px] border border-line bg-white p-5 shadow-sm sm:p-6">
        <h2 className="font-display text-lg font-bold">
          What to write so we can help
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          For a bug report, tell us what you were doing when it happened,
          what count looked wrong, and which browser you use — a short
          example of the text helps most. For a feature idea, tell us what
          you want the tool to do and what you would use it for. For a
          question, just ask it plainly.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-body">
          Include an email address if you want a reply; without one, we
          cannot answer back. Sending the message is done by your own
          email app, so keep a copy there if you need a record of what
          you sent.
        </p>
      </div>
      <Faq items={PAGE_FAQS.contact} heading="Contact questions" />
    </>
  );
}
