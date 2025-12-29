import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = translations[lang].hero;

  return (
    <section id="overview" className="relative pt-40 pb-16 md:pt-48 md:pb-32 overflow-hidden min-h-screen flex flex-col justify-center items-center text-center">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
            {t.new}
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            {t.titleStart}<br className="md:hidden" />
            <span className="text-primary-500 dark:text-primary-400">
              {t.titleEnd}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl md:text-2xl text-gray-500 dark:text-gray-400 font-light leading-relaxed">
            {t.subtitle}
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group">
              {t.buy}
            </Button>
            <a href="#design" className="group flex items-center text-lg font-medium text-primary-600 dark:text-primary-400 hover:underline">
              {t.learnMore}
              <ChevronRight size={20} className="ml-1 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-16 md:mt-24 relative"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-gray-200 dark:shadow-primary-900/20 mx-auto max-w-5xl aspect-[16/9] bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-800">
             {/* Placeholder for Product Image */}
             <img 
               src="https://picsum.photos/1920/1080?grayscale&blur=2" 
               alt="n6.network Dashboard" 
               className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent dark:from-black/40 pointer-events-none"></div>
             
             {/* UI Overlay Mockup */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-white/50 font-light text-2xl tracking-widest uppercase">Dashboard Interface</div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;