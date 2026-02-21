'use client';

import { motion } from 'framer-motion';
import { Phone, ArrowDown } from 'lucide-react';

const siteConfig = {
  phoneDisplay: '(281) 924-7955',
  phoneRaw: '2819247955',
};

export default function Hero() {
  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className="relative w-full overflow-hidden bg-dark-navy pt-28 pb-24 md:pt-32 md:pb-28 flex items-center min-h-[85vh]">
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/junkremovalhero.jpg"
          alt="Junk removal truck in Pasadena Texas serving the Greater Houston area"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/85 to-[#0a1628]/70" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-green-500/10 px-4 py-2 text-sm font-bold text-green-400 border border-green-500/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Available 24/7 for Quote & Pickup
          </div>

          <h1 className="jjr-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] font-bold tracking-tight mb-6">
            JUNK <span className="text-orange-500">REMOVAL</span>
            <br />
            <span className="text-white/30">PASADENA </span>
            <span className="text-blue-400">&amp; HOUSTON</span>
          </h1>

          <p className="mb-8 max-w-lg text-base md:text-lg text-slate-300 leading-relaxed">
            Pasadena&apos;s trusted junk removal service. Same-day hauling for homes, businesses, and
            construction sites across Houston, Baytown, Pearland, and the entire Greater Houston area.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="group inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 pl-3 pr-8 py-3 text-white font-bold shadow-xl shadow-orange-500/30 transition-all hover:shadow-2xl hover:shadow-orange-500/40 hover:-translate-y-1 active:translate-y-0"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:scale-110">
                <Phone className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-extrabold uppercase tracking-widest text-white/80">
                  Call 24/7
                </span>
                <span className="text-2xl font-bold leading-none tracking-tight">{siteConfig.phoneDisplay}</span>
              </div>
            </a>

            <button
              onClick={scrollToQuote}
              className="mt-2 sm:mt-0 group flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <span className="underline underline-offset-4 decoration-slate-500/50 group-hover:decoration-white transition-all">
                or get a free quote online
              </span>
              <ArrowDown className="h-4 w-4 -rotate-90 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            Serving Pasadena, Houston, Baytown, Pearland, League City &amp; more
          </p>
        </motion.div>
      </div>

      {/* Angled divider */}
      <div className="absolute -bottom-1 left-0 right-0 z-20 hidden md:block">
        <svg viewBox="0 0 1440 60" className="w-full h-10 md:h-14 block" preserveAspectRatio="none">
          <path d="M0 60L1440 0V60H0Z" fill="#faf8f5" />
        </svg>
      </div>
    </section>
  );
}
