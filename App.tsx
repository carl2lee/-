import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Showcase from './components/Showcase';
import GridFeatures from './components/GridFeatures';
import Footer from './components/Footer';
import AppScreenshots from './components/AppScreenshots';
import { Theme, Language } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [lang, setLang] = useState<Language>('en');

  // Initialize theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  // Update DOM class and localStorage when theme changes
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = translations[lang];

  return (
    <div className="bg-white dark:bg-black min-h-screen text-gray-900 dark:text-white transition-colors duration-300 font-sans selection:bg-primary-500/30">
      <Header theme={theme} toggleTheme={toggleTheme} lang={lang} setLang={setLang} />
      
      <main>
        <Hero lang={lang} />
        <AppScreenshots lang={lang} />
        <Showcase lang={lang} />
        
        {/* Environmental Statement Parallax / Break */}
        <section id="sustainability" className="py-32 bg-primary-50 dark:bg-primary-900/10 flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-primary-800 dark:text-primary-100">
              {t.sustainability.quote}
            </h2>
            <p className="text-lg text-primary-600 dark:text-primary-300">
              {t.sustainability.desc}
            </p>
          </div>
        </section>

        <GridFeatures lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
};

export default App;