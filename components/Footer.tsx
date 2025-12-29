import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang].footer;

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.explore}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Zenith Pro</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Zenith Air</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.accessories}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.service}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.support}</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.warranty}</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.status}</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.about}</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.news}</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.investors}</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">{t.items.jobs}</a></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t.follow}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{t.subscribe}</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder={t.emailPlaceholder}
                className="bg-white dark:bg-black border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-primary-500 w-full"
              />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 dark:text-gray-500">
          <p>{t.rights}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">{t.privacy}</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">{t.terms}</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">{t.sitemap}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;