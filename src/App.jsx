import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import SignatureDevice from './components/SignatureDevice';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovingMarquee from './components/MovingMarquee';
import WahoJourney from './components/WahoJourney';
import PhotoTypography from './components/PhotoTypography';
import EditorialCollage from './components/EditorialCollage';
import WahoMoment from './components/WahoMoment';
import InteractiveFoodShowcase from './components/InteractiveFoodShowcase';
import MenuSection from './components/MenuSection';
import WhatsOnSection from './components/WhatsOnSection';
import SocialPhotoRail from './components/SocialPhotoRail';
import GalleryLightbox from './components/GalleryLightbox';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

// Modals
import ItemDetailModal from './components/ItemDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import BookingModal from './components/BookingModal';

import { GALLERY_IMAGES } from './data/wahoData';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [cursorText, setCursorText] = useState("");

  const handleAddToCart = (itemToAdd) => {
    const existingIndex = cartItems.findIndex(
      i => i.id === itemToAdd.id && JSON.stringify(i.selectedAddons) === JSON.stringify(itemToAdd.selectedAddons)
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += (itemToAdd.quantity || 1);
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...itemToAdd, quantity: itemToAdd.quantity || 1 }]);
    }
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
    } else {
      const updated = [...cartItems];
      updated[index].quantity = newQty;
      setCartItems(updated);
    }
  };

  const handleRemoveItem = (index) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.totalPrice || (item.price * item.quantity)),
    0
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-cream text-espresso relative">
      {/* Custom Desktop Trailing Cursor */}
      <CustomCursor cursorText={cursorText} />

      {/* Floating Signature Visual Device */}
      <SignatureDevice 
        cartCount={cartCount} 
        onOpenCart={() => setCartOpen(true)} 
      />

      {/* Header Navigation */}
      <Navbar 
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Hero Experience */}
      <Hero 
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={() => setBookingOpen(true)}
        setCursorText={setCursorText}
      />

      {/* Infinite Horizontal Text Marquee */}
      <MovingMarquee direction="left" />

      {/* Editorial Scroll Story Section */}
      <WahoJourney setCursorText={setCursorText} />

      {/* Photo Inside Typography Section */}
      <PhotoTypography setCursorText={setCursorText} />

      {/* Asymmetric Real Photography Collage */}
      <EditorialCollage 
        setCursorText={setCursorText}
        onOpenLightbox={(index) => setLightboxIndex(index)}
      />

      {/* The WAHO Moment Parallax Showcase */}
      <WahoMoment 
        setCursorText={setCursorText}
        onOpenBooking={() => setBookingOpen(true)}
      />

      {/* Interactive Focus Food Showcase */}
      <InteractiveFoodShowcase 
        onAddToCart={handleAddToCart}
        onSelectItem={(item) => setSelectedItem(item)}
        setCursorText={setCursorText}
      />

      {/* Marquee Break */}
      <MovingMarquee direction="right" />

      {/* Curated Interactive Menu & Filters */}
      <MenuSection 
        onAddToCart={handleAddToCart}
        onSelectItem={(item) => setSelectedItem(item)}
        setCursorText={setCursorText}
      />

      {/* What's On & Specials Stories */}
      <WhatsOnSection setCursorText={setCursorText} />

      {/* Dual Direction Live Social Photo Rail */}
      <SocialPhotoRail setCursorText={setCursorText} />

      {/* Stills Gallery & Lightbox */}
      <GalleryLightbox 
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => setLightboxIndex((lightboxIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
        onNext={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length)}
        setCursorText={setCursorText}
        onOpenIndex={(idx) => setLightboxIndex(idx)}
      />

      {/* Philosophy & About Section */}
      <AboutSection setCursorText={setCursorText} />

      {/* Stones Corner Location Section */}
      <LocationSection 
        onOpenBooking={() => setBookingOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        setCursorText={setCursorText}
      />

      {/* Footer Signoff */}
      <Footer 
        onOpenBooking={() => setBookingOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Modals & Overlays */}
      <ItemDetailModal 
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal 
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onClearCart={() => setCartItems([])}
      />

      <BookingModal 
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
