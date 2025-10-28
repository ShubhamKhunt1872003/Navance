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
    <section id="vision" ref={ref} className="relative py-20 bg-white overflow-hidden">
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
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#334EA6]/10 to-transparent rounded-full blur-3xl"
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
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-[#00C8FF]/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#334EA6]/5 to-[#00C8FF]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            {translations.vision.title}
          </h2>
          <p className="text-2xl lg:text-3xl text-[#334EA6] font-semibold mb-6">
            {translations.vision.subtitle}
          </p>
          <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            {translations.vision.description}
          </p>
        </motion.div>

        <div className="relative min-h-[450px] flex items-center justify-center py-8">
          <AnimatePresence mode="wait">
            {showCards ? (
              <motion.div
                key="cards"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 w-full max-w-6xl"
              >
                {values.map((value, index) => (
                  <motion.div
                    key={value.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="relative group"
                  >
                    <motion.div
                      whileHover={{ y: -10, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="relative h-full"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/20 to-[#00C8FF]/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                      <div className="relative h-full p-8 lg:p-10 rounded-3xl border-2 border-gray-200 bg-white shadow-lg group-hover:shadow-2xl group-hover:border-[#334EA6] transition-all duration-300">
                        <div className="flex flex-col items-center text-center">
                          <motion.div
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex p-5 lg:p-6 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-6 shadow-lg"
                          >
                            <value.Icon size={48} className="text-white" />
                          </motion.div>
                          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                            {value.label}
                          </h3>
                          <p className="text-base lg:text-lg text-gray-600 leading-relaxed">
                            {value.description}
                          </p>
                        </div>
                        <motion.div
                          className="absolute inset-0 rounded-3xl border-2 border-transparent"
                          animate={{
                            borderColor: ['rgba(51, 78, 166, 0)', 'rgba(51, 78, 166, 0.3)', 'rgba(51, 78, 166, 0)'],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: index * 0.5,
                          }}
                        />
                      </div>
                    </motion.div>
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
                className="relative flex items-center justify-center w-full h-[450px]"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.2, scale: 2.5 }}
                  transition={{ duration: 1.2 }}
                  className="absolute w-[600px] h-[600px] bg-gradient-to-br from-[#334EA6]/40 to-[#00C8FF]/40 rounded-full blur-3xl"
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
                  className="absolute w-[500px] h-[500px]"
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="absolute top-0 left-1/2 w-4 h-4 bg-[#334EA6] rounded-full -translate-x-1/2 shadow-lg" />
                    <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-[#00C8FF] rounded-full -translate-x-1/2 shadow-lg" />
                    <div className="absolute left-0 top-1/2 w-4 h-4 bg-[#334EA6] rounded-full -translate-y-1/2 shadow-lg" />
                    <div className="absolute right-0 top-1/2 w-4 h-4 bg-[#00C8FF] rounded-full -translate-y-1/2 shadow-lg" />
                  </motion.div>
                </motion.div>
                <motion.div
                  animate={{
                    rotate: [0, -360],
                  }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute w-[400px] h-[400px]"
                >
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.7, 0.3],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                      className="absolute w-2 h-2 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] rounded-full"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 45}deg) translateX(200px) translateY(-50%)`,
                      }}
                    />
                  ))}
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
                  className="relative z-10 text-6xl lg:text-8xl xl:text-9xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent"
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
