import React from 'react';
import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

export default function MovingMarquee({ direction = 'left', textItems }) {
  const defaultItems = [
    "WAHO CAFE", "•", "GOOD FOOD", "•", "GOOD COFFEE", "•",
    "BRUNCH ALL DAY", "•", "STONES CORNER", "•", "BELGIAN WAFFLES", "•", "BRISBANE QLD", "•"
  ];

  const items = textItems || defaultItems;
  const repeated = [...items, ...items, ...items, ...items];
  const [ref, isVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`w-full overflow-hidden bg-espresso text-cream py-4 border-y border-oat/20 select-none transition-all duration-700 ${isVisible ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'}`}
      style={{ transformOrigin: 'center' }}
    >
      <div className={`flex items-center gap-6 ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}>
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className={`font-sans-ui text-sm sm:text-base font-bold tracking-widest uppercase whitespace-nowrap ${
              item === '•' ? 'text-terracotta text-lg' : 'text-cream/90 hover:text-terracotta transition-colors'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
