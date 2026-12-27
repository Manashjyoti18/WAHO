import React, { useEffect, useState } from 'react';
import { BRAND_INFO } from '../data/wahoData';

export default function SignatureDevice({ cartCount, onOpenCart }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate subtle continuous floating position based on window height
  const docHeight = typeof document !== 'undefined' ? (document.documentElement.scrollHeight - window.innerHeight) || 1000 : 1000;
  const progress = Math.min(Math.max(scrollY / docHeight, 0), 1);

  // Gentle motion path coordinates
  const moveX = Math.sin(progress * Math.PI * 3) * 40;
  const rotation = progress * 360;

  return (
    <div 
      className="fixed z-[90] right-6 md:right-10 bottom-24 md:bottom-10 pointer-events-auto transition-transform duration-700 ease-out"
      style={{
        transform: `translate3d(${moveX}px, 0, 0) rotate(${rotation}deg)`
      }}
    >
      <button
        onClick={onOpenCart}
        aria-label="WAHO Signature Floating Badge"
        className="group relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-espresso text-cream shadow-2xl flex items-center justify-center border-2 border-oat hover:scale-110 transition-all duration-300 overflow-hidden"
      >
        <img 
          src={BRAND_INFO.badgeLogo} 
          alt="WAHO Emblem"
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
        />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-terracotta text-white font-sans-ui text-xs font-extrabold w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
}
