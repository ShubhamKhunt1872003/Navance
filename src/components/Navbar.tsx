import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin, Instagram, Twitter, Share2, Menu, X, Facebook } from 'lucide-react';


interface NavbarProps {
  translations: any;
}

export const Navbar = ({ translations }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [showSocial, setShowSocial] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setShowMobileMenu(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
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
            <img src="/assets/navance.png" alt="Navance Logo" className="h-12 w-12 object-contain" />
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

          <div className="hidden md:block relative">
            <button
              onClick={() => setShowSocial(!showSocial)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white font-medium hover:shadow-lg transition-all duration-300"
            >
              <Share2 size={20} />
              <span>Connect</span>
            </button>

            <AnimatePresence>
              {showSocial && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden min-w-[180px]"
                >
                  <a
                    href="https://www.linkedin.com/company/navance/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowSocial(false)}
                  >
                    <Linkedin size={20} className="text-[#0077B5]" />
                    <span className="text-gray-700">LinkedIn</span>
                  </a>
                  <a
                    href="https://www.instagram.com/navance.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowSocial(false)}
                  >
                    <Instagram size={20} className="text-[#E4405F]" />
                    <span className="text-gray-700">Instagram</span>
                  </a>
                  <a
                    href="https://x.com/TeamNavance"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowSocial(false)}
                  >
                    <Twitter size={20} className="text-[#1DA1F2]" />
                    <span className="text-gray-700">X (Twitter)</span>
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61583292081281"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowSocial(false)}
                  >
                    <Facebook size={20} className="text-[#3054AA]" />
                    <span className="text-gray-700">Facebook</span>
                  </a>
                  
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {showMobileMenu ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
          </button>
        </div>

        <AnimatePresence>
          {showMobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white/95 backdrop-blur-lg rounded-lg mt-4 shadow-lg"
            >
              <div className="py-4 flex flex-col gap-3">
                {['home', 'goal', 'vision', 'about', 'contact', 'blog'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="text-left px-4 py-2 text-gray-700 hover:text-[#334EA6] hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  >
                    {translations.nav[item]}
                  </button>
                ))}

                <div className="border-t border-gray-200 my-2"></div>

                <div className="px-4 py-2">
                  <button
                    onClick={() => setShowSocial(!showSocial)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white font-medium hover:shadow-lg transition-all duration-300 w-full justify-center"
                  >
                    <Share2 size={20} />
                    <span>Connect</span>
                  </button>

                  <AnimatePresence>
                    {showSocial && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden mt-3"
                      >
                        <div className="flex flex-col gap-2">
                          <a
                            href="https://www.linkedin.com/company/navance/posts/?feedView=all"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <Linkedin size={20} className="text-[#0077B5]" />
                            <span className="text-gray-700">LinkedIn</span>
                          </a>
                          <a
                            href="https://www.facebook.com/profile.php?id=61583292081281"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <Instagram size={20} className="text-[#E4405F]" />
                            <span className="text-gray-700">Instagram</span>
                          </a>
                          <a
                            href="https://x.com/TeamNavance"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            <Twitter size={20} className="text-[#1DA1F2]" />
                            <span className="text-gray-700">X (Twitter)</span>
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
