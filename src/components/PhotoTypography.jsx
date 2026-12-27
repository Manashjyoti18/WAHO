import React from 'react';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

export default function PhotoTypography({ setCursorText }) {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.2 });
  const [parallaxRef, offset] = useParallax(0.12);

  return (
    <section className="py-24 bg-espresso text-cream overflow-hidden relative border-y border-oat/10">
      
      {/* Background radial gradient */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#FFFDF8_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <span className={`font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta mb-4 block reveal-up stagger-1 ${isVisible ? 'is-visible' : ''}`}>
          ART DIRECTION & BRANDING
        </span>

        <h2 className={`font-serif-display text-2xl sm:text-3xl text-sand mb-8 reveal-up stagger-2 ${isVisible ? 'is-visible' : ''}`}>
          Crafted For Coffee & Waffle Enthusiasts
        </h2>

        {/* Oversized Masked Typography — drifts horizontally */}
        <div 
          ref={parallaxRef}
          className={`relative my-8 py-6 select-none cursor-pointer group reveal-scale stagger-3 ${isVisible ? 'is-visible' : ''}`}
          onMouseEnter={() => setCursorText && setCursorText("WAHO PHOTO")}
          onMouseLeave={() => setCursorText && setCursorText("")}
        >
          <div 
            className="font-serif-display text-[16vw] sm:text-[18vw] leading-none tracking-tighter uppercase font-black text-photo-mask transition-transform duration-700 group-hover:scale-[1.02] drift-left"
            style={{
              backgroundImage: `url('/assets/468401137_17932982885958057_583501526043648119_n.jpg')`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'contrast(1.15) brightness(1.05)',
              transform: `translateY(${offset}px)`
            }}
          >
            BRUNCH
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className={`font-sans-ui text-xs sm:text-sm font-bold tracking-widest uppercase bg-cream/90 text-espresso px-6 py-2.5 rounded-full shadow-2xl backdrop-blur-md border border-terracotta/40 reveal-scale stagger-5 ${isVisible ? 'is-visible' : ''}`}>
              STONES CORNER · BRISBANE QLD
            </span>
          </div>
        </div>

        <p className={`mt-8 font-sans-ui text-sm sm:text-base text-oat/80 max-w-xl mx-auto font-normal leading-relaxed reveal-up stagger-6 ${isVisible ? 'is-visible' : ''}`}>
          Every Liege waffle is baked fresh with imported pearl sugar, creating golden caramel pockets that pair perfectly with our specialty espresso blends.
        </p>

      </div>
    </section>
  );
}
