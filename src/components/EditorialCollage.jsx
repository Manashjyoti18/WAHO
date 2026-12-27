import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function CollageItemCard({ item, idx, setCursorText, onOpenLightbox }) {
  const [imgRef, imgVisible] = useScrollReveal({ threshold: 0.05 });

  return (
    <div
      ref={imgRef}
      onClick={() => onOpenLightbox && onOpenLightbox(idx)}
      className={`${item.span} relative group rounded-3xl overflow-hidden shadow-xl border-2 border-oat bg-oat cursor-pointer transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl reveal-up stagger-${idx + 1} ${
        imgVisible ? 'is-visible' : ''
      }`}
      onMouseEnter={() => setCursorText && setCursorText(item.label)}
      onMouseLeave={() => setCursorText && setCursorText("")}
    >
      <div className={`${item.aspect} w-full overflow-hidden relative bg-oat`}>
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-cream">
          <span className="font-sans-ui text-[10px] font-bold tracking-widest uppercase text-sand mb-1">
            {item.label}
          </span>
          <h3 className="font-serif-display text-2xl text-cream">{item.title}</h3>
          <p className="font-sans-ui text-xs text-cream/80 mt-1">{item.subtitle}</p>
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-offwhite/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-sans-ui font-bold uppercase tracking-widest text-espresso shadow-md group-hover:bg-terracotta group-hover:text-white transition-colors">
        {item.label}
      </div>
    </div>
  );
}

export default function EditorialCollage({ setCursorText, onOpenLightbox }) {
  const [headerRef, headerVisible] = useScrollReveal();

  const collageItems = [
    {
      id: 1,
      image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
      title: "SIGNATURE BRUNCH PLATTER",
      subtitle: "Liege Waffles, Crispy Chicken & Berries",
      label: "BRUNCH",
      span: "col-span-12 md:col-span-7 row-span-2",
      aspect: "aspect-[4/3]"
    },
    {
      id: 2,
      image: "/assets/487038338_17947228841958057_2163700909663566798_n.jpg",
      title: "SWAN LATTE ART",
      subtitle: "Single-Origin Specialty Espresso",
      label: "CRAFT COFFEE",
      span: "col-span-12 md:col-span-5",
      aspect: "aspect-square"
    },
    {
      id: 3,
      image: "/assets/724685149_17997118154958057_1586832877138464685_n.jpg",
      title: "STONES CORNER STOREFRONT",
      subtitle: "1/27 Stoneham Street, Brisbane",
      label: "STONES CORNER",
      span: "col-span-12 md:col-span-5",
      aspect: "aspect-square"
    },
    {
      id: 4,
      image: "/assets/471326561_489723547482831_6963460241004875531_n.jpg",
      title: "INTERIOR NEON BRANDING",
      subtitle: "Waffle House Cafe Warm Ambience",
      label: "WARM ATMOSPHERE",
      span: "col-span-12 md:col-span-7",
      aspect: "aspect-[16/9]"
    }
  ];

  return (
    <section className="py-24 bg-cream text-espresso relative overflow-hidden section-wave">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div
          ref={headerRef}
          className={`mb-16 flex flex-col md:flex-row md:items-end justify-between reveal-up ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block mb-2">
              REAL BRAND PHOTOGRAPHY
            </span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">
              INSIDE WAHO CAFE
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md text-espresso/70">
            Every moment captured is real — authentic food, freshly poured coffee, and welcoming Brisbane hospitality.
          </p>
        </div>

        {/* Asymmetric Overlapping Collage Grid */}
        <div className="grid grid-cols-12 gap-6 items-center">
          {collageItems.map((item, idx) => (
            <CollageItemCard
              key={item.id}
              item={item}
              idx={idx}
              setCursorText={setCursorText}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
