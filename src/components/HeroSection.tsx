import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Laptop, Lightbulb, Users, Globe } from 'lucide-react';

interface HeroSectionProps {
  translations: any;
}

export const HeroSection = ({ translations }: HeroSectionProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const floatingIcons = [
    { Icon: BookOpen, delay: 0, duration: 8, x: '10%', y: '20%' },
    { Icon: GraduationCap, delay: 1, duration: 10, x: '80%', y: '15%' },
    { Icon: Laptop, delay: 0.5, duration: 9, x: '15%', y: '70%' },
    { Icon: Lightbulb, delay: 1.5, duration: 7, x: '85%', y: '65%' },
    { Icon: Users, delay: 0.8, duration: 11, x: '50%', y: '10%' },
    { Icon: Globe, delay: 1.2, duration: 8.5, x: '60%', y: '80%' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30 pt-32 pb-20 px-6">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-[#334EA6]/15 to-[#00C8FF]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-tl from-[#00C8FF]/15 to-[#334EA6]/10 rounded-full blur-3xl"
        />

        {floatingIcons.map(({ Icon, delay, duration, x, y }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration,
              repeat: Infinity,
              delay,
              ease: "easeInOut"
            }}
            className="absolute"
            style={{ left: x, top: y }}
          >
            <Icon size={40} className="text-[#334EA6]/30" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
        >
          {translations.hero.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          Blending deep-rooted values with visionary technology to create meaningful digital experiences that connect people, knowledge, and opportunity.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-xl italic text-[#334EA6] mb-12 font-medium"
        >
          "{translations.hero.tagline}"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button
            onClick={() => scrollToSection('goal')}
            className="px-6 py-3 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-base hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            {translations.hero.exploreBtn}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
