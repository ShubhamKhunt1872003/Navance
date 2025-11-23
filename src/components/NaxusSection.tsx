import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Brain, Network, LayoutDashboard, ArrowRight, GraduationCap } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { Icon: Brain, label: 'AI-Powered Course Comparison', description: 'Intelligent matching across universities' },
    { Icon: Network, label: 'Cross-University Study Management', description: 'Seamless coordination across institutions' },
    { Icon: LayoutDashboard, label: 'Role-Adaptive Dashboard & Notifications', description: 'Personalized experience for every user' }
  ];

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setActiveFeature((prev) => (prev + 1) % features.length);
      }, 3000);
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
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-3">
            NEXUS
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            Simplifying cross-border learning.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Juggling multiple portals and comparing courses manually is frustrating. NEXUS unifies courses, schedules, and notifications - making planning effortless.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] flex items-center justify-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute w-72 h-72 bg-gradient-to-br from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full blur-3xl"
            />

            <div className="relative z-10 w-full max-w-md">
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute w-48 h-48 border-2 border-[#334EA6]/30 rounded-full"
                    style={{
                      rotate: `${i * 120}deg`,
                    }}
                    animate={{
                      scale: activeFeature === i ? 1.2 : 1,
                      borderColor: activeFeature === i ? 'rgba(51, 78, 166, 0.6)' : 'rgba(51, 78, 166, 0.3)',
                    }}
                    transition={{ duration: 0.5 }}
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
                className="relative z-20 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-12 border border-[#334EA6]/20"
              >
                <GraduationCap size={80} className="text-[#334EA6] mb-4" />
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
                  NEXUS
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.6 + index * 0.15,
                }}
                className="relative"
              >
                <motion.div
                  animate={{
                    scale: activeFeature === index ? 1.02 : 1,
                    backgroundColor: activeFeature === index ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.8)',
                  }}
                  transition={{ duration: 0.3 }}
                  className="relative p-6 rounded-2xl border border-gray-200 shadow-md overflow-hidden"
                >
                  <motion.div
                    animate={{
                      opacity: activeFeature === index ? 0.1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-br from-[#334EA6] to-[#00C8FF]"
                  />

                  <div className="relative z-10 flex items-start gap-4">
                    <motion.div
                      animate={{
                        scale: activeFeature === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF]"
                    >
                      <feature.Icon size={28} className="text-white" />
                    </motion.div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {feature.label}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {activeFeature === index && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 3, ease: "linear" }}
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] origin-left"
                    />
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
            Explore NEXUS
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
