'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Send, Phone } from 'lucide-react';

const services = [
  'Full-Service Residential Haul-Offs',
  'Same-Day Furniture & Mattress Disposal',
  'Construction Debris Cleanup',
  'Property & Foreclosure Cleanouts',
  'Appliance Recycling',
  'Shed & Hot Tub Demolition',
];

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function QuoteForm() {
  const [phoneValue, setPhoneValue] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleLeadSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setFormStatus('success');
        setPhoneValue('');
        (event.target as HTMLFormElement).reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all';

  return (
    <section id="quote" className="bg-slate-950 py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-orange-500/50" />
              <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.2em]">
                Free Estimate
              </span>
            </div>

            <h2 className="jjr-display text-5xl md:text-6xl font-bold uppercase leading-[0.9] text-white mb-6">
              Get a Free
              <br />
              <span className="text-slate-500">Junk Removal Quote</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed max-w-md mb-8">
              Fill out the form and we&apos;ll get back to you fast with a free, no-obligation
              quote. Or call us directly for immediate service.
            </p>

            <a
              href="tel:2819247955"
              className="group inline-flex items-center gap-4 text-white hover:text-orange-400 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition-transform group-hover:scale-110">
                <Phone className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Call Us Now</span>
                <span className="text-xl font-bold tracking-tight">(281) 924-7955</span>
              </div>
            </a>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-2xl bg-[#0a1628] border border-slate-800 p-6 lg:p-10 shadow-2xl shadow-black/50 min-h-[500px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {formStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-10"
                  >
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-500">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="jjr-display text-4xl font-bold uppercase text-white mb-4">
                      Request Received!
                    </h3>
                    <p className="text-xl text-slate-300 font-medium mb-2">
                      Please keep your phone nearby.
                    </p>
                    <p className="text-slate-400 max-w-xs mx-auto">
                      We will be calling you shortly to confirm your quote details.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="mb-8">
                      <h3 className="jjr-display text-3xl font-bold uppercase text-white mb-2">
                        Get Your Free Quote
                      </h3>
                      <p className="text-slate-400 text-sm">Fill out the details below for a fast response.</p>
                    </div>

                    <form onSubmit={handleLeadSubmit} className="space-y-5">
                      <input type="hidden" name="site" value="jimenezjunkremoval.com" />
                      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="quote-name" className="block text-[11px] font-bold uppercase text-slate-500 tracking-widest mb-2">
                            Name
                          </label>
                          <input type="text" id="quote-name" name="name" required placeholder="John Doe" className={inputClass} />
                        </div>
                        <div>
                          <label htmlFor="quote-phone" className="block text-[11px] font-bold uppercase text-slate-500 tracking-widest mb-2">
                            Phone
                          </label>
                          <input
                            type="tel" id="quote-phone" name="phone" required
                            value={phoneValue}
                            onChange={(e) => setPhoneValue(formatPhone(e.target.value))}
                            placeholder="(281) 000-0000"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="quote-address" className="block text-[11px] font-bold uppercase text-slate-500 tracking-widest mb-2">
                          Address / Zip Code
                        </label>
                        <input type="text" id="quote-address" name="address" placeholder="123 Main St, Houston TX 77001" className={inputClass} />
                      </div>

                      <div>
                        <label htmlFor="quote-service" className="block text-[11px] font-bold uppercase text-slate-500 tracking-widest mb-2">
                          Service Needed
                        </label>
                        <select id="quote-service" name="service" required defaultValue="" className={`${inputClass} appearance-none`}>
                          <option value="" disabled>Select a service...</option>
                          {services.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="quote-details" className="block text-[11px] font-bold uppercase text-slate-500 tracking-widest mb-2">
                          Details
                        </label>
                        <textarea id="quote-details" name="message" rows={3} placeholder="What needs to go?" className={`${inputClass} resize-none`} />
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={formStatus === 'sending'}
                          className="group relative flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-4 text-sm font-extrabold uppercase tracking-widest text-white transition-all hover:bg-orange-400 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-orange-500/25"
                        >
                          {formStatus === 'sending' ? (
                            <span className="animate-pulse">Sending...</span>
                          ) : (
                            <><Send className="h-4 w-4" /> Get My Quote</>
                          )}
                        </button>
                        {formStatus === 'error' && (
                          <p className="mt-3 text-center text-xs text-red-400 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg">
                            Something went wrong. Please try again.
                          </p>
                        )}
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
