'use client';

import { motion } from 'framer-motion';
import { Truck, Sofa, Wrench, Home, Recycle, HardHat } from 'lucide-react';

const services = [
  {
    title: 'Residential Haul-Offs',
    desc: 'Full-service junk removal for homes in Pasadena and Houston. We clear garages, attics, yards, and entire properties — you point, we haul.',
    icon: Truck,
  },
  {
    title: 'Furniture Disposal',
    desc: 'Same-day pickup for sofas, mattresses, recliners, dressers, and other bulky items. We do the heavy lifting and haul it away.',
    icon: Sofa,
  },
  {
    title: 'Construction Debris',
    desc: 'Post-renovation cleanup for contractors and homeowners. Wood, drywall, tile, carpet, and remodeling waste removed fast.',
    icon: Wrench,
  },
  {
    title: 'Foreclosure Cleanouts',
    desc: 'Complete property clearing for landlords, realtors, and property managers across the Greater Houston area. Fast turnaround, thorough clean.',
    icon: Home,
  },
  {
    title: 'Appliance Recycling',
    desc: 'Eco-friendly removal of refrigerators, washers, dryers, dishwashers, ovens, and other household appliances. Responsible disposal guaranteed.',
    icon: Recycle,
  },
  {
    title: 'Light Demolition',
    desc: 'Shed removal, hot tub demolition, playset teardown, deck removal, and small structure demolition. We bring the crew and the equipment.',
    icon: HardHat,
  },
];

export default function BentoServices() {
  return (
    <section id="services" className="bg-dark-surface py-20 md:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-extrabold uppercase tracking-[0.15em] mb-4">
            Our Services
          </span>
          <h2 className="jjr-display text-4xl md:text-5xl font-bold uppercase leading-[0.95]">
            JUNK REMOVAL SERVICES
            <br />
            <span className="text-white/25">IN PASADENA &amp; HOUSTON</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            From single-item pickups to full property cleanouts, we handle every type of junk removal job across the Greater Houston area.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="group bg-dark-surface p-7 md:p-8 transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex items-center gap-3 mb-3">
                <service.icon className="h-5 w-5 text-orange-500 shrink-0" />
                <h3 className="jjr-display text-base font-bold tracking-wide uppercase">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="absolute -bottom-1 left-0 right-0 z-20 hidden md:block">
        <svg viewBox="0 0 1440 60" className="w-full h-10 md:h-14 block" preserveAspectRatio="none">
          <path d="M0 60L1440 0V60H0Z" fill="#faf8f5" />
        </svg>
      </div>
    </section>
  );
}
