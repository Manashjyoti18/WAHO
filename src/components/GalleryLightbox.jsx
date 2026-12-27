import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/wahoData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GalleryLightbox({ activeIndex, onClose, onPrev, onNext, setCursorText, onOpenIndex }) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });

  // Keyboard listener for Lightbox
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onPrev, onNext]);

  return (
    <section id="gallery" className="py-24 bg-cream text-espresso relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-up ${headerVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-2">
              THE GALLERY EXPERIENCE
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">
              STILLS FROM WAHO
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md text-espresso/70">
            Click any photograph for a full-screen view. Keyboard controls enabled (Left, Right, Escape).
          </p>
        </div>

        {/* Gallery Grid with clip reveal */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              onClick={() => onOpenIndex(idx)}
              className={`group relative rounded-3xl overflow-hidden shadow-lg border border-espresso/10 bg-oat cursor-pointer aspect-[3/4] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 clip-reveal-up stagger-${(idx % 4) + 1} ${gridVisible ? 'is-visible' : ''}`}
              onMouseEnter={() => setCursorText && setCursorText("EXPAND")}
              onMouseLeave={() => setCursorText && setCursorText("")}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-cream">
                <span className="font-sans-ui text-[10px] font-extrabold tracking-widest text-sand uppercase mb-1">
                  {img.category}
                </span>
                <h3 className="font-serif-display text-xl text-cream flex items-center justify-between">
                  <span>{img.title}</span>
                  <Maximize2 className="w-4 h-4 text-terracotta" />
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeIndex !== null && (
        <div className="fixed inset-0 z-[120] bg-espresso/95 backdrop-blur-xl text-cream flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-30 p-3 rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Prev Button */}
          <button
            onClick={onPrev}
            className="absolute left-4 sm:left-8 z-30 p-3 rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Next Button */}
          <button
            onClick={onNext}
            className="absolute right-4 sm:right-8 z-30 p-3 rounded-full bg-cream/10 text-cream hover:bg-terracotta transition-colors"
            aria-label="Next Image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Active Image Display */}
          <div className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-cream/20 max-h-[75vh] bg-black/40" style={{ animation: 'fadeIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards' }}>
              <img
                src={GALLERY_IMAGES[activeIndex].src}
                alt={GALLERY_IMAGES[activeIndex].title}
                className="max-h-[75vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="mt-4 text-center">
              <span className="font-sans-ui text-xs text-sand uppercase font-bold tracking-widest block mb-1">
                {GALLERY_IMAGES[activeIndex].category} · {activeIndex + 1} OF {GALLERY_IMAGES.length}
              </span>
              <h3 className="font-serif-display text-2xl text-cream">
                {GALLERY_IMAGES[activeIndex].title}
              </h3>
            </div>
          </div>

        </div>
      )}
    </section>
  );
}
