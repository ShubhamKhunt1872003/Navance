import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Brain, Network, LayoutDashboard, ArrowRight } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      Icon: Brain,
      label: 'AI-Powered Course Comparison',
      description: 'Leverage advanced algorithms to intelligently match and compare courses across multiple universities, providing data-driven insights for optimal academic planning.'
    },
    {
      Icon: Network,
      label: 'Cross-University Study Management',
      description: 'Seamlessly coordinate your academic journey across multiple institutions with unified course tracking, credit management, and schedule synchronization.'
    },
    {
      Icon: LayoutDashboard,
      label: 'Role-Adaptive Dashboard & Notifications',
      description: 'Experience a personalized interface that adapts to your role - student, advisor, or administrator - with smart notifications tailored to your needs.'
    }
  ];

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setActiveFeature((prev) => (prev + 1) % features.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isInView, features.length]);

  return (
    <section id="nexus" ref={ref} className="relative py-32 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-br from-[#334EA6]/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 left-0 w-80 h-80 bg-gradient-to-tr from-[#00C8FF]/10 to-transparent rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            NEXUS
          </motion.h2>
          <motion.p
            className="text-2xl text-[#334EA6] font-semibold mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Simplifying cross-border learning.
          </motion.p>
          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Juggling multiple portals and comparing courses manually is frustrating. NEXUS unifies courses, schedules, and notifications - making planning effortless.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.6 + index * 0.2,
                ease: "easeOut"
              }}
              className="relative"
            >
              <motion.div
                animate={{
                  scale: activeFeature === index ? 1.02 : 1,
                  y: activeFeature === index ? -4 : 0,
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative group"
              >
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#334EA6] to-[#00C8FF] opacity-0 blur-xl"
                  animate={{
                    opacity: activeFeature === index ? 0.2 : 0,
                  }}
                  transition={{ duration: 0.4 }}
                />

                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl border-2 border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#334EA6]/5 to-[#00C8FF]/5"
                    animate={{
                      opacity: activeFeature === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  <div className="relative p-8 md:p-10">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                      <motion.div
                        animate={{
                          scale: activeFeature === index ? 1.1 : 1,
                          rotate: activeFeature === index ? [0, -5, 5, 0] : 0,
                        }}
                        transition={{
                          scale: { duration: 0.4 },
                          rotate: { duration: 0.6, repeat: activeFeature === index ? Infinity : 0, repeatDelay: 2 }
                        }}
                        className="flex-shrink-0"
                      >
                        <div className="relative">
                          <motion.div
                            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#334EA6] to-[#00C8FF]"
                            animate={{
                              opacity: activeFeature === index ? 0.2 : 0,
                              scale: activeFeature === index ? 1.3 : 1,
                            }}
                            transition={{ duration: 0.4 }}
                          />
                          <div className="relative p-5 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] shadow-lg">
                            <feature.Icon size={40} className="text-white" strokeWidth={1.5} />
                          </div>
                        </div>
                      </motion.div>

                      <div className="flex-1">
                        <motion.h3
                          className="text-2xl md:text-3xl font-bold text-gray-900 mb-3"
                          animate={{
                            color: activeFeature === index ? '#334EA6' : '#111827',
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {feature.label}
                        </motion.h3>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                      <motion.div
                        className="hidden md:block"
                        animate={{
                          opacity: activeFeature === index ? 1 : 0.3,
                          scale: activeFeature === index ? 1 : 0.8,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="w-16 h-16 rounded-full border-4 border-[#334EA6] flex items-center justify-center">
                          <motion.div
                            className="text-2xl font-bold text-[#334EA6]"
                            animate={{
                              scale: activeFeature === index ? [1, 1.2, 1] : 1,
                            }}
                            transition={{
                              duration: 0.6,
                              repeat: activeFeature === index ? Infinity : 0,
                              repeatDelay: 1
                            }}
                          >
                            {index + 1}
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: activeFeature === index ? 1 : 0,
                      }}
                      transition={{ duration: 4, ease: "linear" }}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-center mt-16"
        >
          <motion.button
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 25px 50px -12px rgba(51, 78, 166, 0.35)"
            }}
            whileTap={{ scale: 0.98 }}
          >
            Explore NEXUS
            <motion.div
              animate={{
                x: [0, 5, 0]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <ArrowRight size={22} />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
