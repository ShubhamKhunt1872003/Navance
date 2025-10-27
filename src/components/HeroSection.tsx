import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Laptop, Lightbulb, Users, Globe, PenTool, Coffee } from 'lucide-react';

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
    { Icon: PenTool, delay: 0.3, duration: 9.5, x: '25%', y: '45%' },
    { Icon: Coffee, delay: 1.8, duration: 8, x: '75%', y: '40%' },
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
            className="absolute hidden md:block"
            style={{ left: x, top: y }}
          >
            <Icon size={36} className="text-[#334EA6]/30" />
          </motion.div>
        ))}

        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute left-[8%] top-[25%] hidden lg:block"
        >
          <svg width="100" height="120" viewBox="0 0 100 120" className="opacity-40">
            <circle cx="50" cy="30" r="20" fill="#334EA6" opacity="0.3" />
            <rect x="35" y="50" width="30" height="40" rx="5" fill="#334EA6" opacity="0.3" />
            <rect x="25" y="60" width="15" height="25" rx="3" fill="#00C8FF" opacity="0.4" />
            <rect x="30" y="95" width="40" height="20" rx="10" fill="#334EA6" opacity="0.3" />
            <rect x="15" y="70" width="20" height="15" rx="2" fill="#00C8FF" opacity="0.4" />
          </svg>
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -5, 5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute right-[10%] bottom-[20%] hidden lg:block"
        >
          <svg width="110" height="130" viewBox="0 0 110 130" className="opacity-40">
            <circle cx="55" cy="35" r="22" fill="#00C8FF" opacity="0.3" />
            <rect x="38" y="57" width="34" height="45" rx="5" fill="#00C8FF" opacity="0.3" />
            <rect x="72" y="67" width="18" height="30" rx="3" fill="#334EA6" opacity="0.4" />
            <rect x="35" y="102" width="40" height="22" rx="10" fill="#00C8FF" opacity="0.3" />
            <rect x="45" y="75" width="25" height="18" rx="2" fill="#334EA6" opacity="0.4" />
          </svg>
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute left-[20%] bottom-[30%] hidden md:block"
        >
          <svg width="50" height="50" viewBox="0 0 50 50" className="opacity-30">
            <rect x="10" y="15" width="30" height="20" rx="2" fill="#334EA6" />
            <rect x="15" y="20" width="20" height="10" fill="#00C8FF" opacity="0.5" />
          </svg>
        </motion.div>

        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8
          }}
          className="absolute right-[25%] top-[30%] hidden md:block"
        >
          <svg width="45" height="45" viewBox="0 0 45 45" className="opacity-30">
            <path d="M22.5 5 L30 20 L40 22.5 L30 25 L22.5 40 L15 25 L5 22.5 L15 20 Z" fill="#00C8FF" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-6"
        >
          Navance
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold text-gray-900 mb-5"
        >
          {translations.hero.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-gray-600 mb-6 max-w-2xl mx-auto leading-relaxed"
        >
          Blending deep-rooted values with visionary technology to create meaningful digital experiences that connect people, knowledge, and opportunity.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl italic text-[#334EA6] mb-10 font-medium"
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
