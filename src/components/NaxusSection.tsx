import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, BookOpen, Calendar, Bell, Network, Share2, Sparkles } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const floatingIcons = [
    { Icon: BookOpen, delay: 0, duration: 8, x: '10%', y: '15%' },
    { Icon: Calendar, delay: 1, duration: 10, x: '85%', y: '20%' },
    { Icon: Bell, delay: 0.5, duration: 9, x: '15%', y: '75%' },
    { Icon: Network, delay: 1.5, duration: 7, x: '80%', y: '70%' },
    { Icon: Share2, delay: 0.8, duration: 11, x: '50%', y: '10%' },
    { Icon: Sparkles, delay: 1.2, duration: 8.5, x: '65%', y: '85%' },
  ];

  return (
    <section id="nexus" ref={ref} className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-[#334EA6]/15 to-[#00C8FF]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-tl from-[#00C8FF]/15 to-[#334EA6]/10 rounded-full blur-3xl"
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
            <Icon size={36} className="text-[#334EA6]/30" />
          </motion.div>
        ))}

        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute left-[8%] top-[30%] hidden lg:block"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" className="opacity-40">
            <rect x="15" y="20" width="50" height="40" rx="5" fill="#334EA6" opacity="0.3" />
            <rect x="20" y="25" width="40" height="8" rx="2" fill="#00C8FF" opacity="0.4" />
            <rect x="20" y="38" width="35" height="6" rx="2" fill="#00C8FF" opacity="0.3" />
            <rect x="20" y="48" width="30" height="6" rx="2" fill="#00C8FF" opacity="0.3" />
          </svg>
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -5, 5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute right-[10%] bottom-[25%] hidden lg:block"
        >
          <svg width="90" height="90" viewBox="0 0 90 90" className="opacity-40">
            <circle cx="45" cy="45" r="35" fill="#00C8FF" opacity="0.2" />
            <circle cx="45" cy="45" r="25" fill="#334EA6" opacity="0.3" />
            <circle cx="45" cy="45" r="15" fill="#00C8FF" opacity="0.4" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#334EA6]/10 to-[#00C8FF]/10 rounded-full text-[#334EA6] font-semibold text-sm border border-[#334EA6]/20">
              Our First Product
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-4"
          >
            NEXUS
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-[#334EA6] font-semibold mb-6"
          >
            Simplifying cross-border learning
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8"
          >
            A unified platform that brings together courses, schedules, and notifications from multiple universities into one intelligent system.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.button
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              whileHover={{ scale: 1.05 }}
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
      </div>
    </section>
  );
};
