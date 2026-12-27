import React from 'react';
import { MapPin, Navigation, Calendar, ShoppingBag, ExternalLink } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

export default function LocationSection({ onOpenBooking, onOpenCart, setCursorText }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 });
  const [photoRef, photoOffset] = useParallax(0.1);

  return (
    <section id="location" className="py-24 bg-cream text-espresso relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div ref={ref} className={`bg-espresso text-cream rounded-3xl overflow-hidden shadow-2xl border border-oat/20 grid grid-cols-1 lg:grid-cols-12 reveal-scale ${isVisible ? 'is-visible' : ''}`}>
          
          {/* Left Address & Information */}
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
            <div>
              <span className={`font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-3 reveal-left stagger-1 ${isVisible ? 'is-visible' : ''}`}>
                VISIT US IN BRISBANE
              </span>
              <h2 className={`font-serif-display text-4xl sm:text-6xl text-cream mb-6 leading-tight reveal-up stagger-2 ${isVisible ? 'is-visible' : ''}`}>
                WAHO STONES CORNER
              </h2>

              <div className={`space-y-4 mb-8 reveal-up stagger-3 ${isVisible ? 'is-visible' : ''}`}>
                <div className="flex items-start gap-3 text-oat/90 font-sans-ui text-base">
                  <MapPin className="w-5 h-5 text-terracotta flex-shrink-0 mt-1" />
                  <span>{BRAND_INFO.address}</span>
                </div>
              </div>

              <div className={`p-6 rounded-2xl bg-cream/5 border border-cream/10 mb-8 font-sans-ui text-xs text-sand space-y-2 reveal-up stagger-4 ${isVisible ? 'is-visible' : ''}`}>
                <div className="font-bold text-cream text-sm mb-1">Café Details & Pickup</div>
                <p>Located on Stoneham Street in the heart of Stones Corner. Dine-in seating and fast takeaway order pickup available.</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className={`flex flex-wrap gap-4 pt-4 border-t border-cream/15 reveal-up stagger-5 ${isVisible ? 'is-visible' : ''}`}>
              <a
                href={BRAND_INFO.googleMapsUrl} target="_blank" rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-terracotta text-white font-sans-ui text-xs font-bold tracking-wider hover:bg-cream hover:text-espresso transition-all duration-300 flex items-center gap-2 shadow-lg magnetic-btn glass-shine"
                onMouseEnter={() => setCursorText && setCursorText("MAP")}
                onMouseLeave={() => setCursorText && setCursorText("")}
              >
                <Navigation className="w-4 h-4" /><span>GET DIRECTIONS</span><ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button onClick={onOpenBooking} className="px-6 py-3.5 rounded-full border border-cream/30 text-cream font-sans-ui text-xs font-bold tracking-wider hover:bg-cream hover:text-espresso transition-all duration-300 flex items-center gap-2 magnetic-btn glass-shine">
                <Calendar className="w-4 h-4" /><span>BOOK A TABLE</span>
              </button>

              <button onClick={onOpenCart} className="px-6 py-3.5 rounded-full border border-cream/30 text-cream font-sans-ui text-xs font-bold tracking-wider hover:bg-cream hover:text-espresso transition-all duration-300 flex items-center gap-2 magnetic-btn glass-shine">
                <ShoppingBag className="w-4 h-4" /><span>ORDER ONLINE</span>
              </button>
            </div>
          </div>

          {/* Right Photo with parallax */}
          <div ref={photoRef} className="lg:col-span-6 relative min-h-[360px] bg-oat/20 flex items-center justify-center p-6">
            <div className={`w-full h-full rounded-2xl overflow-hidden relative shadow-xl border border-cream/10 group clip-reveal-right stagger-3 ${isVisible ? 'is-visible' : ''}`} style={{ transform: `translateY(${photoOffset}px)` }}>
              <img src="/assets/724685149_17997118154958057_1586832877138464685_n.jpg" alt="WAHO Cafe Storefront at Stones Corner" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-6 left-6 right-6 text-cream">
                <span className="font-sans-ui text-[10px] tracking-widest text-sand uppercase font-bold block mb-1">STOREFRONT FACADE</span>
                <h3 className="font-serif-display text-2xl">1/27 Stoneham Street, Stones Corner</h3>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
