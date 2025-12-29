import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AppScreenshotsProps {
  lang: Language;
}

const AppScreenshots: React.FC<AppScreenshotsProps> = ({ lang }) => {
  const t = translations[lang].appScreenshots;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const cards = [
    { id: 1, title: t.cards.dashboard, img: 'https://picsum.photos/400/800?random=10' },
    { id: 2, title: t.cards.graph, img: 'https://picsum.photos/400/800?random=11' },
    { id: 3, title: t.cards.chat, img: 'https://picsum.photos/400/800?random=12' },
    { id: 4, title: t.cards.profile, img: 'https://picsum.photos/400/800?random=13' },
    { id: 5, title: 'Settings', img: 'https://picsum.photos/400/800?random=14' },
    { id: 6, title: 'Discovery', img: 'https://picsum.photos/400/800?random=15' },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Card width (approx 320px) + gap (32px)
      const scrollAmount = 352;
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 overflow-hidden bg-gray-50 dark:bg-black">
      {/* Header Section: Left Aligned */}
      <div className="max-w-7xl mx-auto px-6 mb-12 text-left">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          {t.title}
        </h2>
        <p className="text-xl text-gray-500 dark:text-gray-400 font-light max-w-2xl">
          {t.subtitle}
        </p>
      </div>

      {/* Carousel Container */}
      <div 
        ref={scrollContainerRef}
        className="relative w-full flex overflow-x-auto snap-x snap-mandatory pb-4 px-6 md:px-12 xl:px-32 no-scrollbar gap-6 md:gap-8 justify-start"
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className="flex-shrink-0 snap-center relative w-[280px] md:w-[320px] aspect-[9/19] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white dark:bg-gray-900 border-[8px] border-gray-100 dark:border-gray-800 select-none"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <img 
              src={card.img} 
              alt={card.title} 
              className="w-full h-full object-cover pointer-events-none"
            />
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none mix-blend-overlay"></div>
            
            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white font-medium text-lg tracking-wide">{card.title}</p>
            </div>
          </motion.div>
        ))}
        {/* Spacer at the end to allow scrolling the last item fully into view if needed */}
        <div className="w-6 md:w-32 flex-shrink-0" />
      </div>

      {/* Navigation Buttons: Bottom Right */}
      <div className="max-w-7xl mx-auto px-6 mt-8 flex justify-end gap-4">
        <button 
          onClick={() => scroll('left')}
          className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 active:scale-95"
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 active:scale-95"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default AppScreenshots;