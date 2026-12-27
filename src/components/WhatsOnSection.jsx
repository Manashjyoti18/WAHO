import React, { useState } from 'react';
import { Calendar, ArrowRight, X } from 'lucide-react';
import { WHATS_ON_STORIES } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function StoryCardItem({ story, idx, setSelectedStory, setCursorText }) {
  const [cardRef, cardVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <div
      ref={cardRef}
      onClick={() => setSelectedStory(story)}
      className={`group bg-offwhite rounded-3xl overflow-hidden border border-espresso/10 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between hover:-translate-y-3 reveal-rotate stagger-${idx + 1} ${
        cardVisible ? 'is-visible' : ''
      }`}
      onMouseEnter={() => setCursorText && setCursorText("READ")}
      onMouseLeave={() => setCursorText && setCursorText("")}
    >
      <div>
        <div className="aspect-[16/10] w-full overflow-hidden bg-oat relative">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <span className="absolute top-4 left-4 bg-terracotta text-white font-sans-ui text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-md">
            {story.category}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-sans-ui text-espresso/60 mb-2 font-semibold">
            <Calendar className="w-3.5 h-3.5 text-terracotta" />
            <span>{story.date}</span>
          </div>
          <h3 className="font-serif-display text-2xl text-espresso group-hover:text-terracotta transition-colors mb-3 leading-snug">
            {story.title}
          </h3>
          <p className="font-sans-ui text-xs text-espresso/75 leading-relaxed line-clamp-3">
            {story.description}
          </p>
        </div>
      </div>
      <div className="px-6 pb-6 pt-2 flex items-center text-xs font-sans-ui font-bold text-terracotta gap-2 group-hover:translate-x-2 transition-transform duration-500">
        <span>READ STORY</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </div>
  );
}

export default function WhatsOnSection({ setCursorText }) {
  const [selectedStory, setSelectedStory] = useState(null);
  const [headerRef, headerVisible] = useScrollReveal();

  return (
    <section id="whats-on" className="py-24 bg-cream text-espresso relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-up ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-2">
              COMMUNITY & NEWS
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">
              WHAT'S ON AT WAHO
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md text-espresso/70">
            Latest stories, seasonal waffle specials, barista updates, and community gatherings at Stones Corner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {WHATS_ON_STORIES.map((story, idx) => (
            <StoryCardItem
              key={story.id}
              story={story}
              idx={idx}
              setSelectedStory={setSelectedStory}
              setCursorText={setCursorText}
            />
          ))}
        </div>

      </div>

      {/* Story Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-[110] bg-espresso/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="bg-cream max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl border border-oat relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation:
                'fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards, slideLeft 0.5s cubic-bezier(0.16,1,0.3,1) forwards'
            }}
          >
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-espresso text-cream hover:bg-terracotta transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/9] w-full relative overflow-hidden bg-oat">
              <img src={selectedStory.image} alt={selectedStory.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-8">
              <span className="font-sans-ui text-xs font-bold tracking-widest text-terracotta uppercase block mb-2">
                {selectedStory.category} · {selectedStory.date}
              </span>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-espresso mb-4">
                {selectedStory.title}
              </h3>
              <p className="font-sans-ui text-sm text-espresso/80 leading-relaxed font-normal">
                {selectedStory.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
