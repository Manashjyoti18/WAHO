import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function MenuSection({ onAddToCart, onSelectItem, setCursorText }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [animating, setAnimating] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [headerRef, headerVisible] = useScrollReveal();
  const [filterRef, filterVisible] = useScrollReveal({ threshold: 0.2 });

  const handleCategoryChange = (catId) => {
    if (catId === activeCategory) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveCategory(catId);
      setAnimating(false);
    }, 350);
  };

  const handleAdd = (e, item) => {
    e.stopPropagation();
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 800);
  };

  const filteredItems = activeCategory === "ALL" ? MENU_ITEMS : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-oat/40 text-espresso relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end justify-between mb-12 reveal-up ${headerVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-2">CURATED MENU · STONES CORNER</span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">THE WAHO MENU</h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md text-espresso/70">
            Crafted fresh to order. Click any item for customization options, dietary info, or to order online for pickup.
          </p>
        </div>

        {/* Category Navigation */}
        <div ref={filterRef} className={`flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none border-b border-espresso/15 reveal-right ${filterVisible ? 'is-visible' : ''}`}>
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-6 py-3 rounded-full font-sans-ui text-xs font-bold tracking-widest uppercase whitespace-nowrap transition-all duration-500 ${
                activeCategory === cat.id
                  ? 'bg-espresso text-cream shadow-md scale-105'
                  : 'bg-cream/80 text-espresso/70 hover:bg-cream hover:text-espresso border border-espresso/10 hover:scale-105'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid with staggered reveals */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ${animating ? 'opacity-0 translate-y-4 scale-[0.98]' : 'opacity-100 translate-y-0 scale-100'}`}>
          {filteredItems.map((item, idx) => {
            const justAdded = addedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className={`group bg-cream rounded-3xl overflow-hidden border border-espresso/10 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between cursor-pointer hover:-translate-y-2 ${justAdded ? 'ring-4 ring-terracotta/40 ring-offset-2' : ''}`}
                onMouseEnter={() => setCursorText && setCursorText("INSPECT")}
                onMouseLeave={() => setCursorText && setCursorText("")}
                style={{ transitionDelay: `${idx * 0.08}s` }}
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-oat relative">
                    <img
                      src={item.image} alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {item.popular && (
                      <span className="absolute top-4 left-4 bg-terracotta text-white font-sans-ui text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-md">POPULAR</span>
                    )}
                    <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-sans-ui font-bold text-espresso uppercase shadow-md">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif-display text-2xl text-espresso group-hover:text-terracotta transition-colors mb-2">{item.name}</h3>
                    <p className="font-sans-ui text-xs text-espresso/75 leading-relaxed line-clamp-2 mb-4 font-normal">{item.description}</p>
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.map((tag, i) => (
                          <span key={i} className="text-[10px] font-sans-ui font-semibold text-terracotta bg-terracotta/10 px-2.5 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-espresso/10">
                  <div>
                    <span className="font-sans-ui text-[10px] text-espresso/60 uppercase tracking-widest block font-bold">PRICE</span>
                    <span className="font-serif-display text-2xl text-espresso">${item.price.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={(e) => handleAdd(e, item)}
                    className={`px-5 py-2.5 rounded-full font-sans-ui text-xs font-bold tracking-wider flex items-center gap-2 shadow-md magnetic-btn glass-shine transition-all duration-300 ${
                      justAdded ? 'bg-sage text-white scale-110' : 'bg-espresso text-cream hover:bg-terracotta'
                    }`}
                  >
                    <Plus className={`w-4 h-4 transition-transform duration-500 ${justAdded ? 'rotate-[360deg]' : ''}`} />
                    <span>{justAdded ? 'ADDED!' : 'ADD TO ORDER'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
