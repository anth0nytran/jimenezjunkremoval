'use client';

import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-darkest border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <img
                src="/images/hero_no_bg.png"
                alt="Jimenez Junk Removal logo"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[260px]">
              Professional junk removal, cleanouts, and light demolition for Pasadena, Houston, and the surrounding Greater Houston area. Available 24/7.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 jjr-display text-xs font-bold uppercase tracking-widest text-slate-400">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              {[
                { label: 'Home', href: '#' },
                { label: 'Services', href: '#services' },
                { label: 'Service Areas', href: '#service-areas' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Get a Free Quote', href: '#quote' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 jjr-display text-xs font-bold uppercase tracking-widest text-slate-400">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-500">
              {[
                'Residential Haul-Offs',
                'Furniture Disposal',
                'Appliance Recycling',
                'Foreclosure Cleanouts',
                'Construction Debris',
                'Light Demolition',
              ].map((item) => (
                <li key={item}>
                  <a href="#services" className="hover:text-orange-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 jjr-display text-xs font-bold uppercase tracking-widest text-slate-400">
              Contact Us
            </h4>
            <address className="not-italic">
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>Pasadena, TX 77501<br />Serving Greater Houston</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-orange-500 shrink-0" />
                  <a href="tel:2819247955" className="hover:text-white transition-colors">
                    (281) 924-7955
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-orange-500 shrink-0" />
                  <a href="mailto:jimenezfastservices@gmail.com" className="hover:text-white transition-colors text-xs">
                    jimenezfastservices@gmail.com
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-white/[0.05] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-8 text-xs text-slate-600">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p>&copy; {new Date().getFullYear()} Jimenez Junk Removal. All rights reserved.</p>
            <p>Junk Removal in Pasadena, Houston, Baytown, Pearland, League City & Clear Lake TX</p>
          </div>
          <p>
            Website by <a href="https://quicklaunchweb.us" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-orange-500 transition-colors">QuickLaunchWeb</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
