'use client';

import { Phone } from 'lucide-react';

const siteConfig = {
    phoneDisplay: '(281) 924-7955',
    phoneRaw: '2819247955',
};

export default function StickyCall() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-dark-navy/95 backdrop-blur-md border-t border-white/10 p-4 safe-area-pb">
            <div className="flex items-center justify-between gap-4 max-w-sm mx-auto">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500">
                        24/7 Hotline
                    </span>
                    <span className="text-sm font-medium text-white/80">
                        Call for a free quote
                    </span>
                </div>
                <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-transform"
                >
                    <Phone className="h-4 w-4" />
                    Call Now
                </a>
            </div>
        </div>
    );
}
