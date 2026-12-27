import React, { useState } from 'react';
import { Coffee, Sun, Heart, Smile, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function WahoJourney({ setCursorText }) {
  const [activeStep, setActiveStep] = useState(0);
  const [headerRef, headerVisible] = useScrollReveal();
  const [contentRef, contentVisible] = useScrollReveal({ threshold: 0.2 });

  const journeySteps = [
    {
      id: "morning", tag: "01 / MORNING RITUAL", title: "Sunlight & Fresh Morning Energy",
      subtitle: "The Stones Corner Morning",
      description: "As the morning light rolls down Stoneham Street, our doors open to the scent of freshly ground beans and warm batter baking on hot irons.",
      image: "/assets/724685149_17997118154958057_1586832877138464685_n.jpg", icon: Sun, bgClass: "bg-cream text-espresso"
    },
    {
      id: "coffee", tag: "02 / ARTISANAL ESPRESSO", title: "Poured With Passion & Precision",
      subtitle: "Craft Coffee Perfection",
      description: "From silky Swan latte art to shaved Belgian chocolate mochas, our baristas elevate your daily coffee into an artisanal craft experience.",
      image: "/assets/487038338_17947228841958057_2163700909663566798_n.jpg", icon: Coffee, bgClass: "bg-espresso text-cream"
    },
    {
      id: "brunch", tag: "03 / SIGNATURE WAFFLES", title: "Crisp, Golden Belgian Feasts",
      subtitle: "All-Day Brunch Delight",
      description: "Thick golden Belgian Liege waffles topped with buttermilk fried chicken, smoked crispy bacon, smashed avocado, and fresh berries.",
      image: "/assets/468401137_17932982885958057_583501526043648119_n.jpg", icon: Sparkles, bgClass: "bg-oat text-espresso"
    },
    {
      id: "good-food", tag: "04 / UNCOMPROMISING QUALITY", title: "Real Ingredients, Rich Flavors",
      subtitle: "Honest Hospitality",
      description: "We source local Queensland produce and craft every dish to order. No shortcuts, just authentic recipes served with heart.",
      image: "/assets/468413337_17932982780958057_7234019695466018163_n.jpg", icon: Heart, bgClass: "bg-offwhite text-espresso"
    },
    {
      id: "community", tag: "05 / GOOD COMPANY", title: "A Space For Families & Friends",
      subtitle: "The WAHO Community",
      description: "From toddlers sharing mini waffles to weekend brunch gatherings with old friends, WAHO is created to bring people together.",
      image: "/assets/468335108_17932983107958057_3405434652803203328_n.jpg", icon: Smile, bgClass: "bg-sage text-cream"
    }
  ];

  const current = journeySteps[activeStep];

  return (
    <section id="journey" className={`py-24 transition-colors duration-700 ${current.bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header — reveal up */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-current/20 reveal-up ${headerVisible ? 'is-visible' : ''}`}
        >
          <div>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase opacity-80 block mb-2">EDITORIAL SCROLL STORY</span>
            <h2 className="font-serif-display text-4xl sm:text-6xl tracking-tight">THE WAHO JOURNEY</h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans-ui text-sm max-w-md opacity-80">
            Click through or explore the five chapters of our daily café ritual at Stones Corner.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="flex overflow-x-auto gap-3 pb-8 mb-12 scrollbar-none">
          {journeySteps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-3 px-5 py-3 rounded-full font-sans-ui text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all duration-500 ${
                  isActive ? 'bg-terracotta text-white shadow-lg scale-105' : 'bg-black/10 hover:bg-black/20 text-current hover:scale-105'
                }`}
              >
                <Icon className={`w-4 h-4 transition-transform duration-500 ${isActive ? 'rotate-12' : ''}`} />
                <span>{step.id}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Story Showcase */}
        <div
          ref={contentRef}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[520px] reveal-up ${contentVisible ? 'is-visible' : ''}`}
        >
          
          {/* Left Content — animated on step change */}
          <div className="lg:col-span-6 flex flex-col justify-center" key={`content-${activeStep}`}>
            <span className="font-sans-ui text-xs font-bold tracking-widest uppercase text-terracotta mb-4 block animate-fade-in">
              {current.tag}
            </span>
            <h3 className="font-serif-display text-3xl sm:text-5xl leading-tight mb-6" style={{ animation: 'fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards' }}>
              {current.title}
            </h3>
            <p className="font-sans-ui text-base sm:text-lg opacity-90 leading-relaxed mb-8" style={{ animation: 'fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.15s forwards', opacity: 0 }}>
              {current.description}
            </p>

            <div className="flex items-center gap-4 pt-4 border-t border-current/20" style={{ animation: 'fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) 0.3s forwards', opacity: 0 }}>
              <span className="font-serif-display text-2xl count-pulse" key={`count-${activeStep}`}>0{activeStep + 1}</span>
              <div className="flex-1 h-1 bg-current/20 rounded-full overflow-hidden">
                <div className="h-full bg-terracotta transition-all duration-700 ease-out" style={{ width: `${((activeStep + 1) / journeySteps.length) * 100}%` }} />
              </div>
              <span className="font-serif-display text-2xl">0{journeySteps.length}</span>
            </div>
          </div>

          {/* Right Photographic Showcase — clip-path reveal on step change */}
          <div className="lg:col-span-6" key={`photo-${activeStep}`}>
            <div 
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-current/20 group aspect-[4/3] bg-black/10 clip-reveal-left is-visible"
              onMouseEnter={() => setCursorText && setCursorText("JOURNEY")}
              onMouseLeave={() => setCursorText && setCursorText("")}
              style={{ animation: 'fadeIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards' }}
            >
              <img src={current.image} alt={current.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-sans-ui text-[10px] tracking-widest uppercase font-bold text-sand block">CHAPTER 0{activeStep + 1}</span>
                <span className="font-serif-display text-2xl">{current.subtitle}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
