import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface FooterProps {
  translations: any;
}

export const Footer = ({ translations }: FooterProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <img src="/NAVANCE (2).png" alt="Navance Logo" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
                Navance
              </span>
            </div>
            <p className="text-gray-400 text-sm text-center md:text-left mb-6">
              {translations.footer.note}
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex flex-col gap-3 items-center md:items-end">
              {['home', 'goal', 'vision', 'about', 'contact', 'blog'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-[#00C8FF] transition-colors"
                >
                  {translations.nav[item]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="border-t border-gray-700 pt-8 text-center"
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} Navance. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
