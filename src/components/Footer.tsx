import { motion } from 'framer-motion';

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
            <p className="text-gray-400 text-sm text-center md:text-left">
              {translations.footer.note}
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex flex-wrap gap-4 justify-center md:justify-end">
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
