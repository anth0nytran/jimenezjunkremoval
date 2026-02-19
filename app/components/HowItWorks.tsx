'use client';

import { motion } from 'framer-motion';
import { Phone, FileCheck, Truck } from 'lucide-react';

const steps = [
  {
    num: '01',
    title: 'Snap & Send',
    desc: 'Text us a photo of what needs to go or call (281) 924-7955. We\'ll give you a free, no-obligation estimate right away.',
    icon: Phone,
  },
  {
    num: '02',
    title: 'Schedule It',
    desc: 'Pick a time that works for you — including evenings and weekends. Same-day junk removal available throughout the Houston area.',
    icon: FileCheck,
  },
  {
    num: '03',
    title: 'Consider It Gone',
    desc: 'Our crew arrives on time, loads everything up, and sweeps the area clean. You only pay when the job is done to your satisfaction.',
    icon: Truck,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-cream py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-slate-900/5 border border-slate-900/10 text-slate-700 text-xs font-extrabold uppercase tracking-[0.15em] mb-4">
            Simple Process
          </span>
          <h2 className="jjr-display text-4xl md:text-5xl font-bold uppercase text-slate-900 tracking-tight">
            HOW JUNK REMOVAL WORKS
          </h2>
          <p className="mt-3 text-slate-500 max-w-lg mx-auto">
            Three steps to a clutter-free space. No complicated forms, no waiting days for a callback. Most jobs completed same-day.
          </p>
        </motion.div>

        <div className="grid gap-8 md:gap-6 md:grid-cols-3 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[56px] left-[20%] right-[20%] h-px bg-gradient-to-r from-orange-300 via-slate-300 to-orange-300 opacity-40" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.5 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative mb-6">
                <div className="h-[72px] w-[72px] rounded-full bg-slate-900 flex items-center justify-center shadow-lg relative z-10">
                  <step.icon className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -top-1.5 -right-1.5 h-7 w-7 rounded-full bg-orange-500 flex items-center justify-center text-[10px] font-extrabold text-white shadow-md z-20">
                  {step.num}
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2 jjr-display tracking-wide uppercase">
                {step.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm max-w-[260px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>


    </section>
  );
}
