import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, BookOpen, Calendar, Bell, Globe } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: BookOpen, title: 'Unified Courses', description: 'All your courses from multiple universities in one place' },
    { icon: Calendar, title: 'Smart Scheduling', description: 'Synchronized calendars across different academic systems' },
    { icon: Bell, title: 'Real-time Alerts', description: 'Never miss deadlines or important announcements' },
    { icon: Globe, title: 'Cross-border Ready', description: 'Seamlessly manage international academic programs' },
  ];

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

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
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
            className="text-lg text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto"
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-xl p-6 border border-[#334EA6]/30 shadow-xl hover:shadow-2xl transition-all h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/0 to-[#00C8FF]/0 group-hover:from-[#334EA6]/10 group-hover:to-[#00C8FF]/10 rounded-xl transition-all"></div>

                <div className="relative">
                  <motion.div
                    animate={{
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                    className="inline-flex p-3 bg-gradient-to-br from-[#334EA6] to-[#00C8FF] rounded-lg mb-4"
                  >
                    <feature.icon className="text-white" size={24} />
                  </motion.div>

                  <h3 className="text-white font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] rounded-b-xl"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
