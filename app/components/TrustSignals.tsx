'use client';

import { motion } from 'framer-motion';
import { Clock, UserCheck, Shield } from 'lucide-react';

const signals = [
  {
    icon: Clock,
    stat: '24/7',
    label: 'Availability',
    desc: 'We work around your schedule. Early mornings, late nights, or weekends—we are ready when you are.',
  },
  {
    icon: UserCheck,
    stat: 'IDEAL',
    label: 'For Everyone',
    desc: 'Perfect for homeowners, realtors, property managers, and construction crews. No job too big or small.',
  },
  {
    icon: Shield,
    stat: 'FULLY',
    label: 'Licensed & Insured',
    desc: 'Peace of mind with every job. We handle your property with professional care and full liability protection.',
  },
];

export default function TrustSignals() {
  return (
    <section className="relative bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-10 md:gap-8 md:grid-cols-3">
          {signals.map((signal, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="text-center md:text-left"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md">
                <signal.icon className="h-5 w-5" />
              </div>
              <div className="mb-2">
                <span className="jjr-display text-4xl md:text-5xl font-bold text-slate-900 leading-none">
                  {signal.stat}
                </span>
                <span className="block text-xs font-extrabold text-orange-600 uppercase tracking-[0.15em] mt-1">
                  {signal.label}
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-[280px] mx-auto md:mx-0">
                {signal.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="absolute -bottom-1 left-0 right-0 z-20 hidden md:block">
        <svg viewBox="0 0 1440 60" className="w-full h-10 md:h-14 block" preserveAspectRatio="none">
          <path d="M0 0L1440 60H0Z" fill="#0c1829" />
        </svg>
      </div>
    </section>
  );
}
