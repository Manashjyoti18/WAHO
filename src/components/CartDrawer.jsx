import React from 'react';
import { X, Trash2, Plus, Minus, MapPin, ArrowRight, ShoppingBag } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onProceedToCheckout }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.totalPrice || (item.price * item.quantity)), 0);

  return (
    <div className="fixed inset-0 z-[130] bg-espresso/80 backdrop-blur-md flex justify-end animate-fade-in">
      
      {/* Backdrop overlay click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-cream text-espresso h-full flex flex-col justify-between shadow-2xl border-l border-oat animate-slide-left">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-espresso/15 flex items-center justify-between bg-oat/40">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-terracotta" />
            <div>
              <h3 className="font-serif-display text-2xl text-espresso">YOUR CART</h3>
              <p className="font-sans-ui text-[10px] text-terracotta font-extrabold tracking-widest uppercase">
                {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-espresso hover:bg-espresso hover:text-cream transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Pickup Location Info Banner */}
        <div className="bg-espresso text-cream px-6 py-3 flex items-center gap-2 text-xs font-sans-ui">
          <MapPin className="w-4 h-4 text-terracotta flex-shrink-0" />
          <span className="truncate">Pickup at: <strong>{BRAND_INFO.shortAddress}</strong></span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-espresso/60 py-12">
              <ShoppingBag className="w-16 h-16 text-espresso/20 mb-4 stroke-1" />
              <h4 className="font-serif-display text-2xl text-espresso mb-2">Cart is empty</h4>
              <p className="font-sans-ui text-xs max-w-xs mb-6">
                Explore our signature Belgian waffles and specialty espresso to add items.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-espresso text-cream font-sans-ui text-xs font-bold tracking-wider hover:bg-terracotta transition-colors"
              >
                EXPLORE MENU
              </button>
            </div>
          ) : (
            cartItems.map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-offwhite border border-espresso/10 shadow-sm relative group">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover bg-oat flex-shrink-0" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between">
                      <h4 className="font-serif-display text-lg text-espresso leading-snug">{item.name}</h4>
                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-espresso/40 hover:text-terracotta transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {item.selectedAddons && item.selectedAddons.length > 0 && (
                      <div className="text-[10px] font-sans-ui text-terracotta font-semibold mt-1">
                        + {item.selectedAddons.map(a => a.name).join(', ')}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-espresso/10">
                    <div className="flex items-center gap-2 bg-cream px-2.5 py-1 rounded-full border border-espresso/20 text-xs">
                      <button onClick={() => onUpdateQuantity(idx, item.quantity - 1)} className="hover:text-terracotta">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-serif-display px-1">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(idx, item.quantity + 1)} className="hover:text-terracotta">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-serif-display text-lg text-espresso">
                      ${((item.unitPrice || item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-oat/50 border-t border-espresso/15 space-y-4">
            <div className="space-y-2 font-sans-ui text-xs">
              <div className="flex justify-between text-espresso/70">
                <span>Subtotal</span>
                <span className="font-semibold text-espresso">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-espresso/70">
                <span>Pickup Option</span>
                <span className="font-semibold text-espresso">Free Counter Pickup</span>
              </div>
              <div className="flex justify-between text-base font-bold text-espresso pt-2 border-t border-espresso/15">
                <span className="font-serif-display text-xl">TOTAL</span>
                <span className="font-serif-display text-2xl text-terracotta">${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-4 rounded-full bg-espresso text-cream hover:bg-terracotta transition-all duration-300 font-sans-ui text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-3 shadow-xl"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
