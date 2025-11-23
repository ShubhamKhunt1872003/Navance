import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calendar, Bell, BookOpen, ArrowRight, Layers, GraduationCap } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showProduct, setShowProduct] = useState(false);

  const features = [
    { Icon: Calendar, label: 'Unified Courses', description: 'All courses in one place' },
    { Icon: Bell, label: 'Smart Notifications', description: 'Never miss a deadline' },
    { Icon: BookOpen, label: 'Easy Comparison', description: 'Compare courses instantly' }
  ];

  return (
    <section id="naxus" ref={ref} className="relative py-32 bg-gradient-to-br from-gray-50 to-blue-50/30 overflow-hidden">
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

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-3">
            Naxus
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            Simplifying cross-border learning.
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Juggling multiple portals and comparing courses manually is frustrating. Naxus unifies courses, schedules, and notifications - making planning effortless.
          </p>
        </motion.div>

        <div className="relative h-[750px] sm:h-[650px] md:h-[550px] lg:h-[350px] flex items-center justify-center mt-16">
          <AnimatePresence mode="wait">
            {!showProduct ? (
              <motion.div
                key="features"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                onAnimationComplete={() => setTimeout(() => setShowProduct(true), 2500)}
                className="absolute inset-0 w-full grid grid-cols-1 md:grid-cols-3 gap-8 content-center"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.label}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.15,
                      ease: "easeOut"
                    }}
                    whileHover={{
                      y: -8,
                      transition: { duration: 0.3 }
                    }}
                    className="relative group"
                  >
                    <div className="relative h-full p-8 rounded-3xl border border-gray-200 group-hover:border-[#334EA6]/30 transition-all duration-300 bg-white shadow-md group-hover:shadow-xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/5 to-[#00C8FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-6 shadow-lg relative z-10">
                        <feature.Icon size={32} className="text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {feature.label}
                      </h3>

                      <p className="text-gray-600 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="naxus"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                onAnimationComplete={() => setTimeout(() => setShowProduct(false), 2500)}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 0.2, scale: 2 }}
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
                  className="relative z-10 flex flex-col items-center"
                >
                  <GraduationCap size={80} className="text-[#334EA6] mb-6" />
                  <div className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
                    NAXUS
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-8"
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all">
            Explore Naxus
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
