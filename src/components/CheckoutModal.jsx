import React, { useState } from 'react';
import { X, CheckCircle2, Clock, MapPin, ShoppingBag, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';

export default function CheckoutModal({ isOpen, onClose, cartItems, onClearCart }) {
  if (!isOpen) return null;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    pickupTime: 'ASAP (15-20 mins)',
    notes: ''
  });

  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const total = cartItems.reduce((sum, item) => sum + (item.totalPrice || (item.price * item.quantity)), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderNumber = "WAHO-" + Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderNumber,
      items: cartItems,
      total,
      customer: form,
      time: form.pickupTime
    });
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-[140] bg-espresso/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-cream max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl border border-oat relative max-h-[90vh] flex flex-col justify-between">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-espresso text-cream hover:bg-terracotta transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmedOrder ? (
          /* Order Confirmation Screen */
          <div className="p-8 text-center my-auto">
            <CheckCircle2 className="w-20 h-20 text-terracotta mx-auto mb-4" />
            <span className="font-sans-ui text-xs font-bold tracking-widest text-terracotta uppercase block mb-1">
              ORDER CONFIRMED
            </span>
            <h3 className="font-serif-display text-4xl text-espresso mb-2">
              THANK YOU, {confirmedOrder.customer.name.toUpperCase()}!
            </h3>
            <p className="font-sans-ui text-xs text-espresso/80 mb-6">
              Order <strong>#{confirmedOrder.orderNumber}</strong> has been received at WAHO Cafe Stones Corner.
            </p>

            <div className="bg-offwhite p-6 rounded-2xl border border-espresso/10 text-left font-sans-ui text-xs space-y-3 mb-8">
              <div className="flex items-center justify-between border-b border-espresso/10 pb-2">
                <span className="text-espresso/60">Pickup Location:</span>
                <span className="font-bold text-espresso">{BRAND_INFO.shortAddress}</span>
              </div>
              <div className="flex items-center justify-between border-b border-espresso/10 pb-2">
                <span className="text-espresso/60">Estimated Pickup Time:</span>
                <span className="font-bold text-terracotta">{confirmedOrder.time}</span>
              </div>
              <div className="flex items-center justify-between pt-1 font-bold text-sm">
                <span>Total Amount Paid:</span>
                <span className="font-serif-display text-lg text-espresso">${confirmedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 rounded-full bg-espresso text-cream font-sans-ui text-xs font-bold tracking-wider hover:bg-terracotta transition-colors uppercase"
            >
              DONE & RETURN TO SITE
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8">
            <div className="mb-6">
              <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-1">
                ONLINE PICKUP ORDER
              </span>
              <h3 className="font-serif-display text-3xl text-espresso">
                CHECKOUT SUMMARY
              </h3>
            </div>

            {/* Order Items Brief */}
            <div className="bg-oat/50 p-4 rounded-2xl border border-espresso/10 mb-6 font-sans-ui text-xs space-y-2">
              <div className="font-bold text-espresso border-b border-espresso/10 pb-2 flex justify-between">
                <span>Order Items ({cartItems.length})</span>
                <span className="font-serif-display text-sm">${total.toFixed(2)}</span>
              </div>
              <div className="max-h-28 overflow-y-auto space-y-1 pt-1 text-espresso/80">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>${((item.unitPrice || item.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Information Inputs */}
            <div className="space-y-4 font-sans-ui text-xs">
              <div>
                <label className="block font-bold text-espresso mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-espresso mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0400 000 000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div>
                  <label className="block font-bold text-espresso mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="sarah@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-espresso mb-1">Desired Pickup Time</label>
                <select
                  value={form.pickupTime}
                  onChange={(e) => setForm({ ...form, pickupTime: e.target.value })}
                  className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                >
                  <option value="ASAP (15-20 mins)">ASAP (approx 15-20 mins)</option>
                  <option value="30 Minutes">In 30 Minutes</option>
                  <option value="45 Minutes">In 45 Minutes</option>
                  <option value="1 Hour">In 1 Hour</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-espresso mb-1">Special Instructions / Dietary Notes</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Extra napkins, syrup on the side..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 pt-4 border-t border-espresso/15">
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-terracotta text-white font-sans-ui text-xs font-bold tracking-widest uppercase hover:bg-espresso transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
              >
                <span>CONFIRM ORDER (${total.toFixed(2)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
