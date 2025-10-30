import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Heart, Users2, Zap } from 'lucide-react';

interface VisionSectionProps {
  translations: any;
}

export const VisionSection = ({ translations }: VisionSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showCards, setShowCards] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCards(prev => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const values = [
    { Icon: Heart, label: 'Empathy', description: 'Understanding human needs' },
    { Icon: Users2, label: 'Inclusion', description: 'Building for everyone' },
    { Icon: Zap, label: 'Progress', description: 'Driving innovation forward' }
  ];

  return (
    <section id="vision" ref={ref} className="relative py-32 bg-white overflow-hidden">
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
          className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-[#334EA6]/10 to-transparent rounded-full blur-2xl"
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
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#00C8FF]/10 to-transparent rounded-full blur-2xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-3">
            {translations.vision.title}
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            {translations.vision.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {translations.vision.description}
          </p>
        </motion.div>

        <div className="relative h-[950px] sm:h-[650px] md:h-[400px] lg:h-[350px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {showCards ? (
              <motion.div
                key="cards"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 content-center"
              >
                {values.map((value, index) => (
                  <motion.div
                    key={value.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="relative group"
                  >
                    <div className="relative h-full p-8 rounded-3xl border-2 border-gray-200 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
                      <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-4 shadow-lg">
                        <value.Icon size={32} className="text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {value.label}
                      </h3>
                      <p className="text-base text-gray-600">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="navance"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.3, scale: 2 }}
                  transition={{ duration: 1 }}
                  className="absolute w-96 h-96 bg-gradient-to-br from-[#334EA6]/30 to-[#00C8FF]/30 rounded-full blur-3xl"
                />
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute w-80 h-80"
                >
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-[#334EA6] rounded-full -translate-x-1/2" />
                  <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-[#00C8FF] rounded-full -translate-x-1/2" />
                  <div className="absolute left-0 top-1/2 w-3 h-3 bg-[#334EA6] rounded-full -translate-y-1/2" />
                  <div className="absolute right-0 top-1/2 w-3 h-3 bg-[#00C8FF] rounded-full -translate-y-1/2" />
                </motion.div>
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10 text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent"
                >
                  NAVANCE
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
