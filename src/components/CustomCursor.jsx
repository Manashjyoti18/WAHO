import React, { useEffect, useState } from 'react';

export default function CustomCursor({ cursorText }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || 
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animFrame;

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const followLoop = () => {
      setTrailPos((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.2,
        y: prev.y + (pos.y - prev.y) * 0.2
      }));
      animFrame = requestAnimationFrame(followLoop);
    };

    animFrame = requestAnimationFrame(followLoop);

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [pos, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Smooth Trailing Ring */}
      <div 
        className="fixed pointer-events-none z-[9998] hidden md:block transition-all duration-75"
        style={{
          left: `${trailPos.x}px`,
          top: `${trailPos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div 
          className={`rounded-full border border-terracotta/40 bg-terracotta/5 transition-all duration-300 ${
            cursorText ? 'w-24 h-24 blur-[1px]' : 'w-10 h-10'
          }`}
        />
      </div>

      {/* Primary Contextual Cursor */}
      <div 
        className="fixed pointer-events-none z-[9999] hidden md:block"
        style={{
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div 
          className={`rounded-full flex items-center justify-center transition-all duration-200 ${
            cursorText 
              ? 'w-20 h-20 bg-terracotta text-white font-sans-ui text-xs font-bold uppercase tracking-wider shadow-2xl scale-110 border border-cream/40' 
              : 'w-4 h-4 bg-espresso shadow-md ring-4 ring-terracotta/30'
          }`}
        >
          {cursorText && <span className="text-center px-1 animate-fade-in">{cursorText}</span>}
        </div>
      </div>
    </>
  );
}
