import React from 'react';
import { Heart, Sparkles, Coffee } from 'lucide-react';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

export default function AboutSection({ setCursorText }) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [photoRef, photoVisible] = useScrollReveal({ threshold: 0.15 });
  const [highlightRef, highlightVisible] = useScrollReveal({ threshold: 0.3 });
  const [parallaxRef, offset] = useParallax(0.08);

  return (
    <section id="about" className="py-24 bg-oat/30 text-espresso relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Editorial Composition */}
          <div ref={headerRef} className="lg:col-span-6">
            <span className={`font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta mb-4 block reveal-left stagger-1 ${headerVisible ? 'is-visible' : ''}`}>
              OUR PHILOSOPHY
            </span>

            <h2 className={`font-serif-display text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-espresso mb-8 reveal-up stagger-2 ${headerVisible ? 'is-visible' : ''}`}>
              A LITTLE<br />
              <span className="text-terracotta italic font-normal">MORE THAN</span><br />
              A CAFE.
            </h2>

            <div className={`space-y-6 font-sans-ui text-base text-espresso/80 font-normal leading-relaxed reveal-up stagger-3 ${headerVisible ? 'is-visible' : ''}`}>
              <p>
                WAHO Cafe was born out of a love for authentic Belgian Liege waffles and uncompromised specialty coffee in the heart of Stones Corner, Brisbane.
              </p>
              <p>
                From early morning flat whites crafted with locally roasted blends, to our famous fried chicken waffle feasts and sweet berry dessert stacks, every recipe is made to elevate everyday moments into memories.
              </p>
            </div>

            {/* Quick Highlights */}
            <div ref={highlightRef} className={`grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-espresso/15 reveal-up stagger-4 ${highlightVisible ? 'is-visible' : ''}`}>
              <div className="flex items-start gap-3 group">
                <div className="p-2.5 rounded-full bg-terracotta/10 text-terracotta group-hover:bg-terracotta group-hover:text-cream transition-colors duration-300">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-lg text-espresso">Specialty Roast</h4>
                  <p className="font-sans-ui text-xs text-espresso/70">Single-origin espresso poured daily</p>
                </div>
              </div>

              <div className="flex items-start gap-3 group">
                <div className="p-2.5 rounded-full bg-terracotta/10 text-terracotta group-hover:bg-terracotta group-hover:text-cream transition-colors duration-300">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-lg text-espresso">Pearl Sugar Waffles</h4>
                  <p className="font-sans-ui text-xs text-espresso/70">Authentic caramelized Liege batter</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Layered Photography — stacked with parallax */}
          <div ref={photoRef} className="lg:col-span-6 relative">
            <div
              ref={parallaxRef}
              className={`relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-cream bg-oat aspect-[4/5] max-w-md mx-auto lg:ml-auto clip-reveal-circle stagger-2 ${photoVisible ? 'is-visible' : ''}`}
              style={{ transform: `translateY(${offset}px)` }}
            >
              <img src="/assets/469865060_480676075054245_7134608363034509376_n.jpg" alt="WAHO Storefront Celebration" className="w-full h-full object-cover" />
            </div>

            {/* Overlapping Secondary Photo */}
            <div className={`hidden sm:block absolute -bottom-8 -left-4 z-20 w-56 aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-cream bg-oat clip-reveal-left stagger-5 ${photoVisible ? 'is-visible' : ''}`}>
              <img src="/assets/471326561_489723547482831_6963460241004875531_n.jpg" alt="WAHO Neon Light" className="w-full h-full object-cover" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
