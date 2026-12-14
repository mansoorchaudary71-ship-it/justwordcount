import { useState } from 'react';
import type { FaqItem } from '../data/pages';
import { HOME_FAQS } from '../data/pages';
import Reveal from './Reveal';

export default function Faq({
  items = HOME_FAQS,
  heading = 'Frequently asked questions',
}: {
  items?: FaqItem[];
  /** Page-specific heading so the section heading is never the same
   *  on two pages. The FAQPage schema is generated from `items`,
   *  not from this heading, so it is unaffected. */
  heading?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Reveal className="mt-12">
      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold tracking-tight">
          {heading}
        </h2>
        <div className="mt-4 divide-y divide-line overflow-hidden rounded-[20px] border border-line bg-white shadow-sm">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className={
                    isOpen
                      ? 'flex w-full items-center justify-between gap-4 bg-peri-soft/70 px-5 py-4 text-left font-semibold text-ink'
                      : 'flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink hover:bg-peri-soft/60'
                  }
                >
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-lg font-normal text-royal"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <p
                  hidden={!isOpen}
                  className="px-5 pb-5 leading-relaxed text-body"
                >
                  {item.a}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}
