import React, { useState } from 'react';
import { X, Plus, Minus, Check, ShoppingBag } from 'lucide-react';

export default function ItemDetailModal({ item, onClose, onAddToCart }) {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (addon) => {
    if (selectedAddons.some(a => a.name === addon.name)) {
      setSelectedAddons(selectedAddons.filter(a => a.name !== addon.name));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = item.price + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onAddToCart({
      ...item,
      quantity,
      selectedAddons,
      unitPrice,
      totalPrice
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] bg-espresso/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in">
      <div className="bg-cream max-w-xl w-full rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-oat relative max-h-[90vh] flex flex-col justify-between">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-espresso text-cream hover:bg-terracotta transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          {/* Item Image */}
          <div className="aspect-[16/10] w-full relative overflow-hidden bg-oat">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 bg-terracotta text-white font-sans-ui text-[10px] font-extrabold tracking-widest px-3 py-1 rounded-full uppercase shadow-md">
              {item.category}
            </span>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <h3 className="font-serif-display text-3xl text-espresso mb-2">
              {item.name}
            </h3>
            <p className="font-sans-ui text-sm text-espresso/80 leading-relaxed mb-6 font-normal">
              {item.description}
            </p>

            {/* Customization Add-ons */}
            {item.customizations && item.customizations.length > 0 && (
              <div className="mb-6 pt-6 border-t border-espresso/15">
                <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-3">
                  CUSTOMIZE YOUR ORDER
                </span>
                <div className="space-y-2.5">
                  {item.customizations.map((addon, i) => {
                    const isSelected = selectedAddons.some(a => a.name === addon.name);
                    return (
                      <button
                        key={i}
                        onClick={() => toggleAddon(addon)}
                        className={`w-full flex items-center justify-between p-3.5 rounded-2xl border font-sans-ui text-xs transition-all duration-200 ${
                          isSelected
                            ? 'bg-espresso text-cream border-espresso shadow-md'
                            : 'bg-offwhite text-espresso border-espresso/15 hover:border-espresso/40'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 font-semibold">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-cream bg-terracotta' : 'border-espresso/40'}`}>
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span>{addon.name}</span>
                        </div>
                        <span className="font-bold">+${addon.price.toFixed(2)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Order Bar */}
        <div className="p-6 bg-oat/50 border-t border-espresso/15 flex items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-cream px-4 py-2 rounded-full border border-espresso/20 shadow-inner">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-1 text-espresso hover:text-terracotta transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-serif-display text-lg w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-1 text-espresso hover:text-terracotta transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add CTA */}
          <button
            onClick={handleAdd}
            className="flex-1 py-3.5 px-6 rounded-full bg-espresso text-cream hover:bg-terracotta transition-all duration-300 font-sans-ui text-xs font-bold tracking-wider uppercase flex items-center justify-between shadow-xl"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO CART</span>
            </span>
            <span className="font-serif-display text-lg">${totalPrice.toFixed(2)}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
