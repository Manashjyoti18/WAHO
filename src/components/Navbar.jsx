import React, { useState, useEffect } from 'react';
import { ShoppingBag, Calendar, Menu as MenuIcon, X, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';

export default function Navbar({ cartCount, cartTotal, onOpenCart, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'JOURNEY', href: '#journey' },
    { label: 'MENU', href: '#menu' },
    { label: 'SHOWCASE', href: '#showcase' },
    { label: 'WHAT\'S ON', href: '#whats-on' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'LOCATION', href: '#location' }
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'bg-cream/90 backdrop-blur-md py-3 border-b border-oat/60 shadow-sm' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border border-espresso/20 group-hover:scale-105 transition-transform duration-300">
              <img src={BRAND_INFO.badgeLogo} alt="WAHO Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif-display text-xl md:text-2xl tracking-tight text-espresso leading-none">
                WAHO
              </span>
              <span className="font-sans-ui text-[10px] tracking-widest text-terracotta uppercase font-bold">
                STONES CORNER
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans-ui text-xs font-bold tracking-widest text-espresso/80 hover:text-terracotta transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-terracotta hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="font-sans-ui text-xs font-bold tracking-wider px-5 py-2.5 rounded-full border border-espresso/30 hover:border-espresso text-espresso hover:bg-espresso hover:text-cream transition-all duration-300 flex items-center gap-2 magnetic-btn"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>BOOK A TABLE</span>
            </button>

            <button
              onClick={onOpenCart}
              className="font-sans-ui text-xs font-bold tracking-wider px-5 py-2.5 rounded-full bg-espresso text-cream hover:bg-terracotta transition-all duration-300 flex items-center gap-2.5 shadow-md magnetic-btn"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{cartCount > 0 ? `CART (${cartCount}) · $${cartTotal.toFixed(2)}` : 'ORDER ONLINE'}</span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-espresso text-cream flex items-center justify-center"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta text-white font-sans-ui text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-espresso hover:text-terracotta transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[95] bg-espresso/95 text-cream flex flex-col justify-between p-8 backdrop-blur-xl animate-fade-in lg:hidden">
          <div className="flex justify-between items-center pt-4 border-b border-cream/10 pb-6">
            <div className="flex items-center gap-3">
              <img src={BRAND_INFO.badgeLogo} alt="Logo" className="w-10 h-10 rounded-full border border-cream/20" />
              <div>
                <div className="font-serif-display text-2xl text-cream">WAHO CAFE</div>
                <div className="font-sans-ui text-[10px] text-sand tracking-widest">STONES CORNER · BRISBANE</div>
              </div>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="text-cream p-2">
              <X className="w-8 h-8" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif-display text-4xl text-cream hover:text-terracotta transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-cream/10">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-4 rounded-full bg-cream text-espresso font-sans-ui text-sm font-bold tracking-wider flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK A TABLE</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-xs font-sans-ui text-sand pt-2">
              <MapPin className="w-3.5 h-3.5 text-terracotta" />
              <span>1/27 Stoneham Street, Stones Corner</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
