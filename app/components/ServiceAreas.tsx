'use client';

import { motion } from 'framer-motion';

const cities = [
  'Pasadena',
  'Houston',
  'Baytown',
  'Alvin',
  'Pearland',
  'Friendswood',
  'League City',
  'Clear Lake',
];

export default function ServiceAreas() {
  return (
    <section id="service-areas" className="bg-dark-navy py-24 relative overflow-hidden">
      {/* Top Divider - Cream to match section above, creating the diagonal reveal */}
      <div className="absolute -top-1 left-0 right-0 z-20 hidden md:block">
        <svg viewBox="0 0 1440 60" className="w-full h-10 md:h-14 block" preserveAspectRatio="none">
          <path d="M0 0 H1440 V60 L0 0 Z" fill="#faf8f5" />
        </svg>
      </div>
      {/* Background image + overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/houston_background.png"
          alt="Houston Skyline"
          className="h-full w-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/80 to-[#0a1628]/40" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex items-center gap-3 mb-6 justify-center">
            <div className="h-px w-8 bg-blue-500/50" />
            <span className="text-blue-400 text-xs font-bold uppercase tracking-[0.2em]">
              Where We Work
            </span>
            <div className="h-px w-8 bg-blue-500/50" />
          </div>

          <h2 className="jjr-display text-5xl md:text-7xl font-bold uppercase leading-[0.9] text-white mb-8">
            Serving Houston &
            <br />
            <span className="text-white/50">Surrounding Areas</span>
          </h2>

          <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            Based in Pasadena, our trucks cover the entire Greater Houston area with fast arrival times and professional service.
          </p>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {cities.map((city, idx) => (
              <span
                key={city}
                className="px-6 py-2.5 rounded-full bg-slate-900/50 border border-slate-700/50 text-slate-200 text-sm font-medium hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-white transition-all cursor-default backdrop-blur-sm"
              >
                {city}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
