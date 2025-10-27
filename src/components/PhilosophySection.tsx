import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Compass, Target, Map, Sparkles, TrendingUp, Rocket } from 'lucide-react';

interface PhilosophySectionProps {
  translations: any;
}

export const PhilosophySection = ({ translations }: PhilosophySectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const floatingIcons = [
    { Icon: Target, delay: 0, duration: 8, x: '10%', y: '20%' },
    { Icon: Map, delay: 1, duration: 10, x: '80%', y: '15%' },
    { Icon: Sparkles, delay: 0.5, duration: 9, x: '15%', y: '70%' },
    { Icon: TrendingUp, delay: 1.5, duration: 7, x: '85%', y: '65%' },
    { Icon: Rocket, delay: 0.8, duration: 11, x: '60%', y: '80%' },
  ];

  return (
    <section id="philosophy" ref={ref} className="relative py-32 bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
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
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-flex p-6 rounded-full bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-8 shadow-2xl"
          >
            <Compass size={48} className="text-white" />
          </motion.div>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-8">
            {translations.philosophy.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            {translations.philosophy.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
