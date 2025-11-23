import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Building2, BookOpen } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-[#03233E] via-[#0F4C81] to-[#03233E]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-[#D5E6F2]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 right-1/3 w-96 h-96 bg-[#0F4C81]/30 rounded-full blur-3xl"
        />

        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -100],
              x: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeOut"
            }}
            className="absolute w-1 h-1 bg-[#D5E6F2] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-80 h-80">
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={{
                    y: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8"
                >
                  <div className="p-4 bg-[#D5E6F2]/20 backdrop-blur-sm border border-[#D5E6F2]/30 rounded-2xl shadow-lg shadow-[#0F4C81]/20">
                    <Building2 size={32} className="text-[#D5E6F2]" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.7
                  }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8"
                >
                  <div className="p-4 bg-[#D5E6F2]/20 backdrop-blur-sm border border-[#D5E6F2]/30 rounded-2xl shadow-lg shadow-[#0F4C81]/20">
                    <Building2 size={32} className="text-[#D5E6F2]" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{
                    y: [-10, 10, -10],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.4
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8"
                >
                  <div className="p-4 bg-[#D5E6F2]/20 backdrop-blur-sm border border-[#D5E6F2]/30 rounded-2xl shadow-lg shadow-[#0F4C81]/20">
                    <Building2 size={32} className="text-[#D5E6F2]" />
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative p-8 bg-[#D5E6F2]/20 backdrop-blur-md border-2 border-[#D5E6F2]/40 rounded-3xl shadow-2xl shadow-[#0F4C81]/30">
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#D5E6F2]/0 via-[#D5E6F2]/20 to-[#D5E6F2]/0"
                  />
                  <GraduationCap size={64} className="text-white relative z-10" />
                </div>
              </motion.div>
            </div>

            <div className="absolute left-8 bottom-12 max-w-xs">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="space-y-3 text-[#D5E6F2]/90"
              >
                <motion.p
                  className="text-sm italic flex items-start gap-2"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <BookOpen size={18} className="flex-shrink-0 mt-0.5" />
                  Students struggle with multiple university portals.
                </motion.p>
                <motion.p
                  className="text-sm italic flex items-start gap-2"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <BookOpen size={18} className="flex-shrink-0 mt-0.5" />
                  Naxus brings everything together in one beautiful interface.
                </motion.p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
              >
                Introducing{' '}
                <motion.span
                  animate={{
                    textShadow: [
                      '0 0 10px rgba(213, 230, 242, 0.5)',
                      '0 0 20px rgba(213, 230, 242, 0.8)',
                      '0 0 10px rgba(213, 230, 242, 0.5)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-gradient-to-r from-[#D5E6F2] via-white to-[#D5E6F2] bg-clip-text text-transparent"
                >
                  Naxus
                </motion.span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-xl text-[#D5E6F2] font-medium mb-4"
              >
                The unified academic dashboard for the Across Alliance.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-base text-white/80 leading-relaxed"
              >
                Navigate your academic journey with ease. Naxus consolidates all your university portals,
                schedules, grades, and resources into one seamless experience. Built for students across the
                Across Alliance universities.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#D5E6F2] to-white text-[#03233E] rounded-full font-semibold text-lg shadow-lg shadow-[#D5E6F2]/30 hover:shadow-2xl hover:shadow-[#D5E6F2]/50 transition-all duration-300 overflow-hidden"
              >
                <motion.div
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <span className="relative z-10">Learn More</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
