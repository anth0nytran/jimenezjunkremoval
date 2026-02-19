'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Phone } from 'lucide-react';

const faqs = [
  {
    q: 'Do you offer same-day junk removal in Pasadena and Houston?',
    a: 'Yes. Same-day junk removal service is available throughout Pasadena, Houston, and surrounding cities based on crew availability. Call us early in the day for the best chance at same-day pickup.',
  },
  {
    q: 'Are you available after normal business hours?',
    a: 'Yes. We provide 24/7 junk removal availability, including after-hours and weekend appointments to fit your schedule. We understand junk doesn\'t wait for business hours.',
  },
  {
    q: 'What areas do you serve for junk removal?',
    a: 'We serve Pasadena, Houston, Baytown, Alvin, Pearland, Friendswood, League City, Clear Lake, and the entire Greater Houston area. Our main hub is in Pasadena, TX.',
  },
  {
    q: 'Do you handle heavy items like hot tubs and sheds?',
    a: 'Yes. We specialize in light demolition and heavy hauling across the Houston area. Our crew has the equipment to safely remove hot tubs, sheds, playsets, decks, and other large structures.',
  },
  {
    q: 'How much does junk removal cost in Pasadena TX?',
    a: 'Pricing is based on volume — how much space your items take up in our truck. We provide upfront, transparent quotes with no hidden fees. Call (281) 924-7955 for a free estimate.',
  },
  {
    q: 'Do you offer free estimates for junk removal?',
    a: 'Yes. We provide free, no-obligation estimates for all junk removal jobs. You can call us at (281) 924-7955 or text us a photo of what you need removed for a quick quote.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-dark-surface py-20 md:py-28 border-t border-white/[0.04]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-extrabold uppercase tracking-[0.15em] mb-4">
            Common Questions
          </span>
          <h2 className="jjr-display text-3xl md:text-4xl font-bold uppercase leading-[0.95]">
            JUNK REMOVAL FAQ
            <br />
            <span className="text-white/25">PASADENA &amp; HOUSTON</span>
          </h2>
          <p className="mt-3 text-slate-400 leading-relaxed text-sm">
            If you don&apos;t see your question here, give us a call. We&apos;re happy to help with any junk removal questions.
          </p>

          <a
            href="tel:2819247955"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition-all hover:bg-orange-500 hover:text-white group"
          >
            <Phone className="h-4 w-4 text-orange-500 group-hover:text-white transition-colors" />
            (281) 924-7955
          </a>
        </motion.div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03] transition-all hover:bg-white/[0.05]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="flex w-full items-center justify-between p-4 md:p-5 text-left"
              >
                <span className="text-sm font-bold text-white pr-4">{faq.q}</span>
                <span
                  className={`ml-3 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all ${
                    openIndex === idx ? 'bg-orange-500 text-white' : 'bg-white/[0.08] text-slate-500'
                  }`}
                >
                  {openIndex === idx ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/[0.05] px-4 md:px-5 pb-4 pt-3 text-slate-400 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
