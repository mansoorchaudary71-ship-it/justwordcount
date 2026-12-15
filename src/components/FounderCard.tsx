import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  CONTACT_WHATSAPP,
  FOUNDER_ADDRESS,
  FOUNDER_NAME,
  SUPPORT_HOURS,
} from '../data/pages';
import { EmailIcon, WhatsAppIcon } from './ContactIcons';

/** Founder / operator card shared by the Company & Trust pages. */
export default function FounderCard() {
  return (
    <div className="mt-4 rounded-[20px] border border-line bg-white p-5 shadow-sm sm:p-6">
      <p className="font-display text-lg font-bold">
        {FOUNDER_NAME}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-body">
        Founder &amp; Lead Operator, JustWordCount
        <br />
        {FOUNDER_ADDRESS}
        <br />
        Support hours: {SUPPORT_HOURS}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-body">
        Call / WhatsApp:{' '}
        <a
          href={CONTACT_PHONE_TEL}
          className="font-medium text-royal hover:text-navy hover:underline"
        >
          {CONTACT_PHONE_DISPLAY}
        </a>
        <br />
        Email:{' '}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-1.5 font-medium text-royal hover:text-navy hover:underline"
        >
          <EmailIcon />
          {CONTACT_EMAIL}
        </a>
      </p>
      <p className="mt-4 flex flex-wrap gap-3">
        <a
          href={CONTACT_PHONE_TEL}
          className="inline-block rounded-full bg-royal px-5 py-3 text-sm font-semibold text-white hover:bg-royal-dark"
        >
          Call now
        </a>
        <a
          href={CONTACT_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-royal hover:bg-peri-soft"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-royal hover:bg-peri-soft"
        >
          <EmailIcon />
          Email us
        </a>
      </p>
    </div>
  );
}
