import React, { useState } from 'react';
import { X, Calendar, Clock, Users, CheckCircle2, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/wahoData';

export default function BookingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:30 AM',
    guests: '2 People',
    seating: 'Dine-In Main Room',
    notes: ''
  });

  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = "RES-" + Math.floor(1000 + Math.random() * 9000);
    setConfirmedBooking({
      ref,
      ...form
    });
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

        {confirmedBooking ? (
          <div className="p-8 text-center my-auto">
            <CheckCircle2 className="w-20 h-20 text-terracotta mx-auto mb-4" />
            <span className="font-sans-ui text-xs font-bold tracking-widest text-terracotta uppercase block mb-1">
              TABLE RESERVED
            </span>
            <h3 className="font-serif-display text-4xl text-espresso mb-2">
              SEE YOU SOON, {confirmedBooking.name.toUpperCase()}!
            </h3>
            <p className="font-sans-ui text-xs text-espresso/80 mb-6">
              Reservation Reference <strong>#{confirmedBooking.ref}</strong> has been logged.
            </p>

            <div className="bg-offwhite p-6 rounded-2xl border border-espresso/10 text-left font-sans-ui text-xs space-y-2 mb-8">
              <div className="flex justify-between border-b border-espresso/10 pb-2">
                <span className="text-espresso/60">Location:</span>
                <span className="font-bold text-espresso">{BRAND_INFO.shortAddress}</span>
              </div>
              <div className="flex justify-between border-b border-espresso/10 pb-2">
                <span className="text-espresso/60">Date & Time:</span>
                <span className="font-bold text-terracotta">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-espresso/60">Party Size:</span>
                <span className="font-bold text-espresso">{confirmedBooking.guests}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-4 rounded-full bg-espresso text-cream font-sans-ui text-xs font-bold tracking-wider hover:bg-terracotta transition-colors uppercase"
            >
              CLOSE RESERVATION
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="overflow-y-auto p-6 sm:p-8">
            <div className="mb-6">
              <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-1">
                STONES CORNER RESERVATIONS
              </span>
              <h3 className="font-serif-display text-3xl text-espresso">
                BOOK A TABLE AT WAHO
              </h3>
            </div>

            <div className="space-y-4 font-sans-ui text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-espresso mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>

                <div>
                  <label className="block font-bold text-espresso mb-1">Time Slot *</label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  >
                    <option value="07:30 AM">07:30 AM</option>
                    <option value="08:30 AM">08:30 AM</option>
                    <option value="09:30 AM">09:30 AM</option>
                    <option value="10:30 AM">10:30 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="01:30 PM">01:30 PM</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-espresso mb-1">Number of Guests *</label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  >
                    <option value="1 Person">1 Person</option>
                    <option value="2 People">2 People</option>
                    <option value="3 People">3 People</option>
                    <option value="4 People">4 People</option>
                    <option value="5-6 People">5-6 People (Group)</option>
                    <option value="7+ Large Group">7+ Large Group</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-espresso mb-1">Seating Area</label>
                  <select
                    value={form.seating}
                    onChange={(e) => setForm({ ...form, seating: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  >
                    <option value="Dine-In Main Room">Dine-In Main Room</option>
                    <option value="Outdoor Terrace">Outdoor Terrace</option>
                    <option value="Highchair / Family Table">Highchair / Family Table</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-espresso mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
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
                  <label className="block font-bold text-espresso mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full p-3.5 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-espresso mb-1">Special Requests / Highchair / Allergy Notes</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Birthday celebration, highchair needed for toddler..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-espresso/20 bg-offwhite text-espresso focus:outline-none focus:border-terracotta"
                />
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-espresso/15">
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-terracotta text-white font-sans-ui text-xs font-bold tracking-widest uppercase hover:bg-espresso transition-all duration-300 shadow-xl"
              >
                CONFIRM TABLE RESERVATION
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
