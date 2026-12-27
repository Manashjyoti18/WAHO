import React from 'react';
import { Instagram, Facebook, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Footer({ onOpenBooking, onOpenCart }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={ref} className="bg-espresso text-cream pt-24 pb-12 relative overflow-hidden border-t border-oat/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-oat/15 reveal-up ${isVisible ? 'is-visible' : ''}`}>
          
          {/* Brand Wordmark & Tagline */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <img src={BRAND_INFO.badgeLogo} alt="Logo" className="w-12 h-12 rounded-full border border-oat/30 animate-pulse" style={{ animationDuration: '4s' }} />
              <div>
                <span className="font-serif-display text-3xl text-cream block leading-none">WAHO CAFE</span>
                <span className="font-sans-ui text-[10px] text-terracotta tracking-widest font-bold uppercase">STONES CORNER · BRISBANE</span>
              </div>
            </div>
            <p className="font-sans-ui text-sm text-oat/80 max-w-sm font-normal leading-relaxed">
              Waffle House & Artisanal Coffee. Handcrafted Liege waffles, double-fried chicken, and single-origin espresso at 1/27 Stoneham Street.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 font-sans-ui text-xs font-bold tracking-widest uppercase space-y-3">
            <span className="text-terracotta block mb-4 text-[10px]">EXPLORE</span>
            <a href="#menu" className="block hover:text-terracotta transition-colors py-1 hover:translate-x-1 duration-300">MENU & ORDERING</a>
            <a href="#journey" className="block hover:text-terracotta transition-colors py-1 hover:translate-x-1 duration-300">THE WAHO JOURNEY</a>
            <a href="#whats-on" className="block hover:text-terracotta transition-colors py-1 hover:translate-x-1 duration-300">WHAT'S ON</a>
            <a href="#gallery" className="block hover:text-terracotta transition-colors py-1 hover:translate-x-1 duration-300">GALLERY STILLS</a>
            <a href="#location" className="block hover:text-terracotta transition-colors py-1 hover:translate-x-1 duration-300">LOCATION & MAP</a>
          </div>

          {/* Actions & Socials */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="font-sans-ui text-[10px] font-bold tracking-widest uppercase text-terracotta block mb-4">RESERVATIONS & ORDERS</span>
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={onOpenBooking}
                  className="px-5 py-2.5 rounded-full bg-cream text-espresso font-sans-ui text-xs font-bold tracking-wider hover:bg-terracotta hover:text-cream transition-all duration-300 magnetic-btn glass-shine"
                >
                  BOOK A TABLE
                </button>
                <button
                  onClick={onOpenCart}
                  className="px-5 py-2.5 rounded-full bg-terracotta text-white font-sans-ui text-xs font-bold tracking-wider hover:bg-cream hover:text-espresso transition-all duration-300 magnetic-btn glass-shine"
                >
                  ORDER ONLINE
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-cream/70">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full border border-cream/20 hover:text-terracotta hover:border-terracotta hover:scale-110 transition-all duration-300" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full border border-cream/20 hover:text-terracotta hover:border-terracotta hover:scale-110 transition-all duration-300" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Oversized Signature Signoff */}
        <div className={`my-16 text-center select-none reveal-scale ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="font-serif-display text-[12vw] sm:text-[11vw] leading-none tracking-tight text-oat/20 hover:text-terracotta/50 transition-colors duration-700 uppercase cursor-pointer">
            SEE YOU AT WAHO.
          </h2>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans-ui text-xs text-oat/60 border-t border-oat/10">
          <div>
            © {new Date().getFullYear()} WAHO CAFE — STONES CORNER. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sand hover:text-terracotta transition-all duration-300 py-1 hover:-translate-y-1"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
