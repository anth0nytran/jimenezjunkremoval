'use client';

import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const siteConfig = {
  businessName: 'Jimenez Junk Removal',
  phoneDisplay: '(281) 924-7955',
  phoneRaw: '2819247955',
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToQuote = () => {
    const quoteSection = document.getElementById('quote');
    if (!quoteSection) return;
    const y = quoteSection.getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled && !isMobileMenuOpen
          ? 'bg-dark-navy/95 backdrop-blur-xl py-3 shadow-lg border-b border-white/10'
          : 'bg-transparent py-4 md:py-5'
          }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <a href="#" className="group relative z-50" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src="/images/hero_no_bg.png"
              alt={`${siteConfig.businessName} logo`}
              className="h-9 w-auto md:h-12 transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'Service Areas', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-bold tracking-wide transition-colors text-white/80 hover:text-white hover:text-orange-500"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Call Priority */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={scrollToQuote}
              className="text-sm font-bold text-white/70 hover:text-white transition-colors"
            >
              Get a Quote
            </button>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 flex items-center gap-2"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 relative z-50 text-white transition-colors hover:text-orange-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu - Dark Theme */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-dark-navy flex flex-col pt-24 px-6 md:hidden overflow-y-auto"
          >
            {/* Background elements to match vibe */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] to-[#0c1829] -z-10" />

            <div className="flex flex-col items-center w-full space-y-6">
              {['Services', 'Service Areas', 'FAQ'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="jjr-display text-2xl font-bold uppercase tracking-wider text-white w-full text-center py-3 border-b border-white/10 active:text-orange-500 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}




              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="w-full max-w-sm rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-orange-500/20 active:scale-95 transition-transform flex items-center justify-center gap-3"
              >
                <Phone className="h-5 w-5" />
                Call Now
              </a>

              <button
                onClick={scrollToQuote}
                className="w-full max-w-sm rounded-full bg-white/5 border border-white/10 px-8 py-4 text-lg font-bold text-white active:bg-white/10 transition-colors"
              >
                Get a Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
