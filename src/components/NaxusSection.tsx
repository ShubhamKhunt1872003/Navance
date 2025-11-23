import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Network, LayoutDashboard, ArrowRight, Sparkles } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { Icon: Brain, title: 'AI-Powered', subtitle: 'Course Comparison' },
    { Icon: Network, title: 'Cross-University', subtitle: 'Study Management' },
    { Icon: LayoutDashboard, title: 'Role-Adaptive', subtitle: 'Dashboard & Notifications' }
  ];

  return (
    <section id="nexus" ref={ref} className="relative py-32 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 overflow-hidden">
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

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-3">
            NEXUS
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            Simplifying cross-border learning.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Juggling multiple portals and comparing courses manually is frustrating. NEXUS unifies everything - making planning effortless.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative bg-white/60 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-gray-200 shadow-xl"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="bg-gradient-to-r from-[#334EA6] to-[#00C8FF] p-4 rounded-2xl shadow-lg"
              >
                <Sparkles size={32} className="text-white" />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.5 + index * 0.15,
                    ease: "easeOut"
                  }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="relative group"
                >
                  <div className="text-center p-6 rounded-2xl bg-white/80 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.3 }}
                      className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-4 shadow-md"
                    >
                      <feature.Icon size={28} className="text-white" />
                    </motion.div>
                    <h3 className="text-base font-bold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#334EA6] mt-1">
                      {feature.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-10 text-center"
            >
              <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                From intelligent course matching to seamless coordination across institutions, NEXUS brings your entire academic journey together in one powerful platform.
              </p>
              <motion.button
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore NEXUS
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight size={20} />
                </motion.div>
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute -bottom-4 -left-4 w-24 h-24 bg-[#334EA6]/10 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute -top-4 -right-4 w-32 h-32 bg-[#00C8FF]/10 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.7, 0.5]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  );
};
