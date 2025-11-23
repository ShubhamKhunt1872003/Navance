import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, Bell, Users, BookOpen, Award } from 'lucide-react';

interface NaxusSectionProps {
  translations: any;
}

export const NaxusSection = ({ translations }: NaxusSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const floatingIcons = [
    { Icon: Calendar, delay: 0, duration: 9, x: '12%', y: '18%' },
    { Icon: Bell, delay: 1.2, duration: 8, x: '82%', y: '12%' },
    { Icon: Users, delay: 0.6, duration: 10, x: '18%', y: '72%' },
    { Icon: BookOpen, delay: 1.8, duration: 11, x: '88%', y: '68%' },
    { Icon: Award, delay: 1, duration: 7, x: '55%', y: '82%' },
  ];

  return (
    <section id="naxus" ref={ref} className="relative py-32 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-[#334EA6]/20 to-transparent rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#00C8FF]/20 to-transparent rounded-full blur-2xl"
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
            <Icon size={36} className="text-[#00C8FF]/30" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="inline-flex p-6 rounded-full bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-8 shadow-2xl"
          >
            <GraduationCap size={48} className="text-white" />
          </motion.div>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-4">
            {translations.naxus.title}
          </h2>

          <p className="text-2xl font-medium text-gray-400 mb-8">
            {translations.naxus.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            {translations.naxus.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 30px rgba(0, 200, 255, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            {translations.naxus.cta}
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
