import React, { useState } from 'react';
import { Plus, Star } from 'lucide-react';
import { MENU_ITEMS } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function InteractiveFoodShowcase({ onAddToCart, onSelectItem, setCursorText }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [addedId, setAddedId] = useState(null);
  const featuredDishes = MENU_ITEMS.slice(0, 4);
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  const handleAdd = (e, dish) => {
    e.stopPropagation();
    onAddToCart(dish);
    setAddedId(dish.id);
    setTimeout(() => setAddedId(null), 800);
  };

  return (
    <section id="showcase" className="py-24 bg-cream text-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-up ${headerVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-2">SIGNATURE SELECTIONS</span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">INTERACTIVE SHOWCASE</h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md text-espresso/70">
            Hover over any signature dish to bring it into focus. Explore pricing and add directly to your online order.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[480px]">
          {featuredDishes.map((dish, idx) => {
            const isHovered = hoveredId === dish.id;
            const isOtherHovered = hoveredId && hoveredId !== dish.id;
            const justAdded = addedId === dish.id;

            return (
              <div
                key={dish.id}
                onMouseEnter={() => { setHoveredId(dish.id); if (setCursorText) setCursorText("FOCUS"); }}
                onMouseLeave={() => { setHoveredId(null); if (setCursorText) setCursorText(""); }}
                onClick={() => onSelectItem(dish)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer border-2 stagger-${idx + 1} ${gridVisible ? '' : 'opacity-0 translate-y-12'} transition-all duration-500 ${
                  isHovered ? 'md:col-span-2 shadow-2xl border-terracotta z-20 scale-[1.02]' 
                  : isOtherHovered ? 'opacity-60 scale-95 border-oat' 
                  : 'border-oat shadow-lg'
                } ${justAdded ? 'ring-4 ring-terracotta/50 ring-offset-2' : ''}`}
                style={{ transitionDelay: gridVisible ? `${idx * 0.12}s` : '0s', opacity: gridVisible ? undefined : 0, transform: gridVisible ? undefined : 'translateY(48px)' }}
              >
                <div className="aspect-[3/4] w-full h-full relative overflow-hidden bg-oat">
                  <img 
                    src={dish.image} alt={dish.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />

                  <div className="absolute top-4 left-4 bg-cream/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-sans-ui font-extrabold tracking-widest text-espresso uppercase flex items-center gap-1 shadow-md">
                    <Star className="w-3 h-3 text-terracotta fill-terracotta" />
                    <span>{dish.category}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-cream flex flex-col justify-end">
                    <span className="font-sans-ui text-xs text-sand font-semibold mb-1">WAHO STONES CORNER</span>
                    <h3 className="font-serif-display text-2xl sm:text-3xl leading-snug mb-2">{dish.name}</h3>
                    
                    <p className={`font-sans-ui text-xs text-cream/80 line-clamp-2 transition-all duration-300 ${isHovered ? 'opacity-100 max-h-20 mb-4' : 'opacity-0 max-h-0'}`}>
                      {dish.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-cream/20">
                      <span className={`font-serif-display text-2xl text-cream transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`}>
                        ${dish.price.toFixed(2)}
                      </span>

                      <button
                        onClick={(e) => handleAdd(e, dish)}
                        className={`px-4 py-2 rounded-full font-sans-ui text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-md transition-all duration-300 glass-shine ${
                          justAdded ? 'bg-sage text-white scale-110' : 'bg-terracotta text-white hover:bg-cream hover:text-espresso'
                        }`}
                      >
                        <Plus className={`w-4 h-4 transition-transform duration-300 ${justAdded ? 'rotate-[360deg]' : ''}`} />
                        <span>{justAdded ? 'ADDED!' : 'ADD'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
