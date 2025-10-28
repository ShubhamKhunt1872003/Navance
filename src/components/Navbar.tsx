import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

interface NavbarProps {
  translations: any;
  currentLanguage?: string;
  onLanguageChange?: (lang: string) => void;
}

export const Navbar = ({ translations, currentLanguage = 'en', onLanguageChange }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <img src="/NAVANCE (2).png" alt="Navance Logo" className="h-12 w-12 object-contain" />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
              Navance
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['home', 'goal', 'vision', 'about', 'contact', 'blog'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:text-[#334EA6] transition-colors font-medium"
              >
                {translations.nav[item]}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              onClick={() => setShowLanguages(!showLanguages)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white font-medium hover:shadow-lg transition-all duration-300"
            >
              <Globe size={20} />
              <span className="uppercase">{currentLanguage}</span>
            </button>

            {showLanguages && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden min-w-[120px]"
              >
                <button
                  onClick={() => {
                    onLanguageChange?.('en');
                    setShowLanguages(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <span>🇬🇧</span>
                  <span>English</span>
                </button>
                <button
                  onClick={() => {
                    onLanguageChange?.('de');
                    setShowLanguages(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <span>🇩🇪</span>
                  <span>Deutsch</span>
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
