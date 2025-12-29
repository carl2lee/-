import React from 'react';
import { motion } from 'framer-motion';
import { Battery, ShieldCheck, Zap, Wifi } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

const FeatureCard = ({ title, desc, icon: Icon, delay }: { title: string, desc: string, icon: any, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="bg-gray-50 dark:bg-gray-900 rounded-3xl p-8 flex flex-col justify-between h-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
  >
    <div className="mb-6">
      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-4">
        <Icon size={24} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

interface GridFeaturesProps {
  lang: Language;
}

const GridFeatures: React.FC<GridFeaturesProps> = ({ lang }) => {
  const t = translations[lang].features;

  return (
    <section id="technology" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">{t.title}</h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 font-light">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900 rounded-3xl overflow-hidden relative h-[400px] flex items-center justify-center"
             >
                <img src="https://picsum.photos/1200/600?random=3" alt="Chip" className="absolute inset-0 w-full h-full object-cover opacity-60" />
                <div className="relative z-10 text-center p-8">
                   <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">{t.chip.title}</h3>
                   <p className="text-gray-300 text-lg">{t.chip.desc}</p>
                </div>
             </motion.div>
          </div>
          
          <FeatureCard 
            title={t.battery.title} 
            desc={t.battery.desc}
            icon={Battery} 
            delay={0.1} 
          />
          <FeatureCard 
            title={t.wifi.title}
            desc={t.wifi.desc} 
            icon={Wifi} 
            delay={0.2} 
          />
          <FeatureCard 
            title={t.privacy.title} 
            desc={t.privacy.desc} 
            icon={ShieldCheck} 
            delay={0.3} 
          />
          {/* Changed gradient to solid primary color */}
          <div className="lg:col-span-1 bg-primary-600 dark:bg-primary-700 rounded-3xl p-8 text-white flex flex-col justify-center">
             <Zap size={48} className="mb-4 text-primary-200" />
             <h3 className="text-3xl font-bold mb-2">{t.charge.title}</h3>
             <p className="text-primary-100">{t.charge.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GridFeatures;