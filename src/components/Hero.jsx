import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Compass, ShoppingBag, Utensils, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Hero({ onOpenCart, onOpenBooking, setCursorText }) {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [loaded, setLoaded] = useState(false);

  // Staggered entrance on mount
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const hotspots = [
    { id: "waffle", top: "28%", left: "48%", title: "Belgian Liege Waffle", desc: "Baked fresh with imported caramelized pearl sugar" },
    { id: "chicken", top: "62%", left: "32%", title: "Crispy Fried Chicken", desc: "Double-dredged buttermilk fried chicken" },
    { id: "coffee", top: "68%", left: "65%", title: "Artisanal Flat White", desc: "Single-origin espresso & silky velvet milk" }
  ];

  const [metaRef, metaVisible] = useScrollReveal({ threshold: 0.3 });

  return (
    <section className="relative min-h-screen w-full bg-cream overflow-hidden pt-28 md:pt-36 pb-16 flex items-center section-wave">
      {/* Background Radial Dots */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#34251F_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Ambient Floating Warm Particles */}
      <div className="absolute top-1/4 left-10 w-4 h-4 rounded-full bg-terracotta/20 blur-sm animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/3 right-12 w-6 h-6 rounded-full bg-sage/30 blur-md animate-float-slow pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 right-1/4 w-3 h-3 rounded-full bg-sand/30 blur-sm animate-float-slow pointer-events-none" style={{ animationDelay: '6s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Staggered Entrance Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
            
            {/* Location Badge — fade in first */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-oat/70 border border-espresso/15 text-espresso font-sans-ui text-[11px] font-bold tracking-widest uppercase mb-6 w-fit shadow-sm transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
              <span>{BRAND_INFO.subTitle}</span>
            </div>

            {/* Typography — line by line reveal */}
            <h1 className="font-serif-display text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] leading-[0.92] text-espresso tracking-tight">
              <span className={`block transition-all duration-700 delay-[200ms] hover:text-terracotta ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                WAHO
              </span>
              <span className={`block text-terracotta italic font-normal transition-all duration-700 delay-[400ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                GOOD FOOD.
              </span>
              <span className={`block transition-all duration-700 delay-[600ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                GOOD MOMENTS.
              </span>
            </h1>

            <p className={`mt-8 font-sans-ui text-base sm:text-lg text-espresso/80 max-w-xl font-normal leading-relaxed transition-all duration-700 delay-[800ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              Stones Corner's home of authentic Liege Belgian waffles, single-origin espresso, and all-day brunch. Crafted with intention at <span className="font-semibold text-espresso">1/27 Stoneham Street</span>.
            </p>

            {/* CTAs — staggered rise */}
            <div className={`mt-10 flex flex-wrap items-center gap-4 transition-all duration-700 delay-[1000ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <a
                href="#menu"
                className="font-sans-ui text-xs md:text-sm font-bold tracking-wider px-8 py-4 rounded-full bg-espresso text-cream hover:bg-terracotta transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl magnetic-btn glass-shine"
                onMouseEnter={() => setCursorText && setCursorText("EXPLORE")}
                onMouseLeave={() => setCursorText && setCursorText("")}
              >
                <Utensils className="w-4 h-4 text-sand" />
                <span>VIEW MENU</span>
              </a>

              <button
                onClick={onOpenCart}
                className="font-sans-ui text-xs md:text-sm font-bold tracking-wider px-8 py-4 rounded-full border-2 border-espresso text-espresso hover:bg-espresso hover:text-cream transition-all duration-300 flex items-center gap-3 magnetic-btn glass-shine"
                onMouseEnter={() => setCursorText && setCursorText("ORDER")}
                onMouseLeave={() => setCursorText && setCursorText("")}
              >
                <ShoppingBag className="w-4 h-4 text-terracotta" />
                <span>ORDER ONLINE</span>
              </button>
            </div>

            {/* Quick Metadata — slide up on scroll */}
            <div
              ref={metaRef}
              className={`mt-12 pt-8 border-t border-espresso/10 grid grid-cols-2 sm:grid-cols-3 gap-6 font-sans-ui text-xs text-espresso/70 reveal-up ${metaVisible ? 'is-visible' : ''}`}
            >
              <div className="stagger-1">
                <span className="block font-bold text-espresso text-sm">ALL-DAY BRUNCH</span>
                <span>Belgian Waffles & Savory Feasts</span>
              </div>
              <div className="stagger-2">
                <span className="block font-bold text-espresso text-sm">ARTISANAL COFFEE</span>
                <span>Single-Origin Specialty Espresso</span>
              </div>
              <div className="hidden sm:block stagger-3">
                <span className="block font-bold text-espresso text-sm">LOCATION</span>
                <span>Stones Corner, Brisbane</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Photo with clip-path reveal */}
          <div className={`lg:col-span-5 order-1 lg:order-2 transition-all duration-1000 delay-[300ms] ${loaded ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-12 scale-95'}`}>
            <div 
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-oat group glass-shine animate-border-glow"
              onMouseEnter={() => setCursorText && setCursorText("WAHO")}
              onMouseLeave={() => setCursorText && setCursorText("")}
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-oat relative">
                <img 
                  src="/assets/468401137_17932982885958057_583501526043648119_n.jpg" 
                  alt="WAHO Signature Feast Platter & Specialty Coffees" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                />

                {/* Rising Steam Wisps */}
                <div className="absolute bottom-[28%] right-[22%] pointer-events-none flex flex-col items-center">
                  <div className="w-1.5 h-8 bg-white/40 rounded-full animate-steam-1 mb-1 blur-[1px]" />
                  <div className="w-2 h-10 bg-white/30 rounded-full animate-steam-2 mb-1 blur-[2px]" />
                  <div className="w-1.5 h-6 bg-white/40 rounded-full animate-steam-3 blur-[1px]" />
                </div>

                {/* Interactive Dish Hotspot Pins */}
                {hotspots.map((spot) => (
                  <div key={spot.id} className="absolute z-20" style={{ top: spot.top, left: spot.left }}>
                    <button
                      onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
                      onMouseEnter={() => setActiveHotspot(spot.id)}
                      onMouseLeave={() => setActiveHotspot(null)}
                      className="relative w-7 h-7 rounded-full bg-terracotta text-white flex items-center justify-center shadow-lg hover:scale-125 transition-transform"
                      aria-label={spot.title}
                    >
                      <span className="absolute inset-0 rounded-full bg-terracotta animate-pulse-ring pointer-events-none" />
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                    {activeHotspot === spot.id && (
                      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-48 bg-espresso/95 backdrop-blur-md text-cream p-3 rounded-2xl shadow-2xl border border-cream/20 text-left font-sans-ui text-xs animate-fade-in z-30 pointer-events-none">
                        <div className="font-serif-display text-sm text-sand mb-0.5">{spot.title}</div>
                        <div className="text-[10px] text-cream/80">{spot.desc}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Top Badge */}
              <div className={`absolute top-6 right-6 bg-offwhite/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-oat shadow-lg flex items-center gap-3 transition-all duration-700 delay-[1200ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
                <Compass className="w-5 h-5 text-terracotta animate-spin" style={{ animationDuration: '12s' }} />
                <div>
                  <div className="font-serif-display text-sm text-espresso">Stones Corner</div>
                  <div className="font-sans-ui text-[10px] text-espresso/70 font-semibold">Brisbane QLD</div>
                </div>
              </div>

              {/* Bottom Card */}
              <div className={`absolute bottom-6 left-6 right-6 bg-espresso/90 backdrop-blur-md text-cream p-5 rounded-2xl border border-oat/20 flex items-center justify-between transition-all duration-700 delay-[1400ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                <div>
                  <span className="font-sans-ui text-[10px] tracking-widest text-sand uppercase font-bold block">SIGNATURE DISH</span>
                  <span className="font-serif-display text-lg sm:text-xl text-cream">The WAHO Grand Feast</span>
                </div>
                <a href="#menu" className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center hover:scale-110 transition-transform shadow-md" aria-label="View Grand Feast">
                  <ArrowDownRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
