import React from 'react';
import { Instagram } from 'lucide-react';

export default function SocialPhotoRail({ setCursorText }) {
  const topImages = [
    "/assets/468401137_17932982885958057_583501526043648119_n.jpg",
    "/assets/487038338_17947228841958057_2163700909663566798_n.jpg",
    "/assets/724685149_17997118154958057_1586832877138464685_n.jpg",
    "/assets/471326561_489723547482831_6963460241004875531_n.jpg"
  ];

  const bottomImages = [
    "/assets/468335753_17932982834958057_7744716577541786972_n.jpg",
    "/assets/469865060_480676075054245_7134608363034509376_n.jpg",
    "/assets/468413337_17932982780958057_7234019695466018163_n.jpg",
    "/assets/468335108_17932983107958057_3405434652803203328_n.jpg"
  ];

  // Repeat for continuous scroll
  const topRepeated = [...topImages, ...topImages, ...topImages];
  const bottomRepeated = [...bottomImages, ...bottomImages, ...bottomImages];

  return (
    <section className="py-16 bg-espresso text-cream overflow-hidden border-y border-oat/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta block">
            LIVE SOCIAL STREAM
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-cream">
            @WAHOCAFE ON INSTAGRAM
          </h2>
        </div>
        
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-cream/20 font-sans-ui text-xs font-bold tracking-wider hover:bg-cream hover:text-espresso transition-colors"
        >
          <Instagram className="w-4 h-4 text-terracotta" />
          <span>FOLLOW WAHO CAFE</span>
        </a>
      </div>

      {/* Top Rail (Left to Right) */}
      <div className="mb-6 overflow-hidden select-none">
        <div className="animate-marquee-right flex gap-4">
          {topRepeated.map((img, i) => (
            <div 
              key={i} 
              className="w-56 sm:w-72 aspect-square rounded-2xl overflow-hidden border border-oat/20 flex-shrink-0 bg-oat/10 group relative cursor-pointer"
              onMouseEnter={() => setCursorText && setCursorText("@WAHOCAFE")}
              onMouseLeave={() => setCursorText && setCursorText("")}
            >
              <img src={img} alt="Social feed" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Rail (Right to Left) */}
      <div className="overflow-hidden select-none">
        <div className="animate-marquee-left flex gap-4">
          {bottomRepeated.map((img, i) => (
            <div 
              key={i} 
              className="w-56 sm:w-72 aspect-square rounded-2xl overflow-hidden border border-oat/20 flex-shrink-0 bg-oat/10 group relative cursor-pointer"
              onMouseEnter={() => setCursorText && setCursorText("@WAHOCAFE")}
              onMouseLeave={() => setCursorText && setCursorText("")}
            >
              <img src={img} alt="Social feed" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
