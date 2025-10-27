import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

interface NavbarProps {
  language: 'en' | 'de';
  onLanguageChange: (lang: 'en' | 'de') => void;
  translations: any;
}

export const Navbar = ({ language, onLanguageChange, translations }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);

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
            <img src="/NAVANCE (2).png" alt="Navance Logo" className="h-10 w-10 object-contain" />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#002BFF] to-[#00C8FF] bg-clip-text text-transparent">
              Navance
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['home', 'goal', 'vision', 'about', 'contact', 'blog'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:text-[#002BFF] transition-colors font-medium"
              >
                {translations.nav[item]}
              </button>
            ))}
          </div>

          <button
            onClick={() => onLanguageChange(language === 'en' ? 'de' : 'en')}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#002BFF] to-[#00C8FF] text-white hover:shadow-lg transition-all"
          >
            <Globe size={18} />
            <span>{language === 'en' ? '🇬🇧 EN' : '🇩🇪 DE'}</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};
