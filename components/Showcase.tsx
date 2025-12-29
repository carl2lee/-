import React from 'react';
import { motion } from 'framer-motion';
import { Language } from '../types';
import { translations } from '../translations';

interface ShowcaseItemProps {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  align: 'left' | 'right';
}

const ShowcaseItem: React.FC<ShowcaseItemProps> = ({ title, subtitle, description, imageSrc, align }) => {
  return (
    <div className="py-24 md:py-32 flex flex-col md:flex-row items-center gap-12 md:gap-24">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className={`flex-1 ${align === 'right' ? 'md:order-1' : 'md:order-2'}`}
      >
        <div className="relative rounded-3xl overflow-hidden aspect-square md:aspect-[4/3] shadow-2xl bg-gray-100 dark:bg-gray-800">
          <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`flex-1 text-center md:text-left ${align === 'right' ? 'md:order-2' : 'md:order-1'}`}
      >
        <h3 className="text-primary-600 dark:text-primary-400 font-semibold tracking-wide uppercase mb-3">
          {subtitle}
        </h3>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-light">
          {description}
        </p>
      </motion.div>
    </div>
  );
};

interface ShowcaseProps {
  lang: Language;
}

const Showcase: React.FC<ShowcaseProps> = ({ lang }) => {
  const t = translations[lang].showcase;

  return (
    <section id="design" className="max-w-7xl mx-auto px-6">
      <ShowcaseItem
        subtitle={t.craftsmanship.subtitle}
        title={t.craftsmanship.title}
        description={t.craftsmanship.description}
        imageSrc="https://picsum.photos/800/800?random=1"
        align="left"
      />
      <ShowcaseItem
        subtitle={t.optics.subtitle}
        title={t.optics.title}
        description={t.optics.description}
        imageSrc="https://picsum.photos/800/800?random=2"
        align="right"
      />
    </section>
  );
};

export default Showcase;