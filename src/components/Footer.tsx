import { motion } from 'framer-motion';
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Mail, Phone } from 'lucide-react';
interface FooterProps {
  translations: any;
}

export const Footer = ({ translations }: FooterProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          {/* Company Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/navance.png" alt="Navance Logo" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
                Navance
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              {translations.footer.note}
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=61583292081281"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://x.com/TeamNavance"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://www.linkedin.com/company/navance/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://www.instagram.com/navance.de/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-gradient-to-r hover:from-[#334EA6] hover:to-[#00C8FF] transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <div className="flex flex-col gap-2">
              {['home', 'goal', 'vision'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-400 hover:text-[#00C8FF] transition-colors text-left"
                >
                  {translations.nav[item]}
                </button>
              ))}
            </div>
          </div>

          {/* More Links */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
            <div className="flex flex-col gap-2">
              {['about', 'contact', 'blog'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-400 hover:text-[#00C8FF] transition-colors text-left"
                >
                  {translations.nav[item]}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col">
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Chemnitz, Germany<br />09111</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="flex-shrink-0" />
                <span className="break-all">navance.team@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="flex-shrink-0" />
                <span>+49 15510 343546</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Navance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
