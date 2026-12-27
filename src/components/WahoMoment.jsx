import React from 'react';
import { Sparkles, MapPin, Coffee } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

export default function WahoMoment({ setCursorText, onOpenBooking }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.15 });
  const [bgRef, bgOffset] = useParallax(0.15);

  return (
    <section ref={ref} className="relative min-h-[85vh] w-full bg-espresso text-cream overflow-hidden flex items-center justify-center py-24 border-y border-oat/20">
      
      {/* Background Image Layer with Parallax & Dark Vignette */}
      <div ref={bgRef} className="absolute inset-0 z-0">
        <img 
          src="/assets/468401137_17932982885958057_583501526043648119_n.jpg" 
          alt="The WAHO Moment"
          className="w-full h-[120%] object-cover opacity-40 filter contrast-125 transition-transform duration-300 ease-out"
          style={{ transform: `translateY(${bgOffset}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/70 to-espresso/90" />
      </div>

      {/* Floating Bokeh Particles */}
      <div className="absolute top-1/3 left-1/4 w-8 h-8 rounded-full bg-terracotta/20 blur-md animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-12 h-12 rounded-full bg-sand/15 blur-lg animate-float-slow pointer-events-none" style={{ animationDelay: '4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Typography Headline */}
          <div className="lg:col-span-7">
            <span className={`font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta mb-4 flex items-center gap-2 reveal-left stagger-1 ${isVisible ? 'is-visible' : ''}`}>
              <Sparkles className="w-4 h-4" />
              <span>AUTHENTIC BRISBANE CAFÉ CULTURE</span>
            </span>

            <h2 className={`font-serif-display text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.88] text-cream tracking-tight reveal-up stagger-2 ${isVisible ? 'is-visible' : ''}`}>
              THE<br />
              <span className="text-terracotta italic font-normal">WAHO</span><br />
              MOMENT
            </h2>
          </div>

          {/* Right Narrative & Booking Callout */}
          <div className={`lg:col-span-5 bg-offwhite/10 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-cream/20 shadow-2xl glass-shine reveal-scale stagger-3 ${isVisible ? 'is-visible' : ''}`}>
            <div className="flex items-center gap-2 text-sand text-xs font-sans-ui font-extrabold uppercase tracking-widest mb-3">
              <Coffee className="w-4 h-4 text-terracotta" />
              <span>STONES CORNER RITUAL</span>
            </div>

            <h3 className="font-serif-display text-2xl sm:text-3xl text-cream mb-4">
              "More than breakfast — it's a feeling."
            </h3>

            <p className="font-sans-ui text-sm sm:text-base text-oat/90 leading-relaxed mb-6 font-normal">
              Whether you are grabbing a morning flat white on your commute through Stones Corner, or sharing a table stacked high with liege waffles, fried chicken, and berry granola parfait with family.
            </p>

            <div className="flex items-center gap-3 text-xs font-sans-ui text-sand mb-8">
              <MapPin className="w-4 h-4 text-terracotta flex-shrink-0" />
              <span>{BRAND_INFO.address}</span>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full py-4 rounded-full bg-terracotta text-white font-sans-ui text-xs font-bold tracking-widest uppercase hover:bg-cream hover:text-espresso transition-all duration-300 shadow-xl flex items-center justify-center gap-2 magnetic-btn glass-shine"
              onMouseEnter={() => setCursorText && setCursorText("RESERVE")}
              onMouseLeave={() => setCursorText && setCursorText("")}
            >
              <span>RESERVE A TABLE FOR THE WEEKEND</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
