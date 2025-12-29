import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, Network, Globe } from 'lucide-react';
import Button from './Button';
import { NavItem, Theme, Language } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  theme: Theme;
  toggleTheme: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, lang, setLang }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang];

  const navItems: NavItem[] = [
    { label: t.nav.overview, href: '#overview' },
    { label: t.nav.design, href: '#design' },
    { label: t.nav.technology, href: '#technology' },
    { label: t.nav.sustainability, href: '#sustainability' },
  ];

  const toggleLang = () => {
    setLang(lang === 'zh' ? 'en' : 'zh');
  };

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[90%] md:max-w-4xl px-4">
        <nav className="mx-auto bg-white/70 dark:bg-neutral-900/70 backdrop-blur-xl border border-gray-200/50 dark:border-white/10 shadow-xl shadow-black/5 rounded-full px-4 py-3 md:py-2.5 flex items-center justify-between transition-all duration-300">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer select-none pl-2">
            <Network className="w-5 h-5 text-primary-500" />
            <span className="text-base font-semibold tracking-tight text-gray-900 dark:text-white hidden sm:block">
              n6.network
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href}
                className="px-4 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-2 pr-1">
            <button 
              onClick={toggleLang}
              className="p-2 rounded-full text-gray-500 hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Switch language"
            >
              <Globe size={16} />
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            {/* Removed Get Access Button */}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
             <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-900 dark:text-white focus:outline-none rounded-full hover:bg-black/5 dark:hover:bg-white/10"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Dropdown (Detached style) */}
      {mobileMenuOpen && (
        <div className="fixed top-24 left-4 right-4 z-40 md:hidden">
          <div className="bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-gray-200/50 dark:border-white/10 rounded-3xl shadow-2xl p-6 flex flex-col items-center space-y-6 animate-fade-in-down">
            {navItems.map((item) => (
              <a 
                key={item.href} 
                href={item.href}
                className="text-lg font-medium text-gray-900 dark:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="w-full h-px bg-gray-200 dark:bg-gray-800"></div>
            <div className="flex items-center justify-between w-full px-8">
               <button 
                  onClick={toggleLang}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <Globe size={20} />
                </button>
                <button 
                  onClick={toggleTheme}
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
            </div>
            <Button className="w-full" onClick={() => setMobileMenuOpen(false)}>
              {t.nav.buy}
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;