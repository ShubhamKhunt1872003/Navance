import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nexus" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(51,78,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(51,78,166,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#334EA6]/20 via-[#00C8FF]/20 to-[#334EA6]/20 rounded-full blur-3xl"></div>
        </motion.div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 border border-[#334EA6]/20 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 border border-[#00C8FF]/20 rounded-full"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full text-[#00C8FF] font-semibold text-sm border border-[#00C8FF]/30">
                Our First Product
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              NEXUS
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-[#00C8FF] font-semibold mb-4"
            >
              Simplifying cross-border learning
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-gray-300 leading-relaxed mb-8"
            >
              A unified platform that brings together courses, schedules, and notifications from multiple universities into one intelligent system.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.button
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-lg font-semibold text-lg shadow-xl hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore NEXUS
                <motion.div
                  animate={{ x: [0, 5, 0] }}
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
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 md:order-2 relative"
          >
            <div className="relative">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotateY: [0, 5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-2xl p-8 border border-[#334EA6]/30 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/5 to-[#00C8FF]/5 rounded-2xl"></div>

                  <div className="relative space-y-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-gradient-to-br from-[#334EA6] to-[#00C8FF] rounded-lg">
                        <Layers className="text-white" size={28} />
                      </div>
                      <div className="h-1 flex-1 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] rounded-full"></div>
                    </div>

                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                        className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-lg p-4 border border-[#334EA6]/20"
                      >
                        <div className="flex items-center gap-3">
                          <motion.div
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.3,
                            }}
                            className="w-3 h-3 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] rounded-full"
                          ></motion.div>
                          <div className="flex-1 h-3 bg-gray-700/50 rounded-full"></div>
                          <div className="w-16 h-3 bg-gray-700/50 rounded-full"></div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                  x: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full blur-2xl"
              ></motion.div>
              <motion.div
                animate={{
                  y: [0, -15, 0],
                  x: [0, 15, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-6 -right-6 w-40 h-40 bg-gradient-to-br from-[#00C8FF]/20 to-[#334EA6]/20 rounded-full blur-2xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
