import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Bell, BookOpen, ArrowRight, Layers } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const floatingIcons = [
    { Icon: Calendar, delay: 0, duration: 8, x: '10%', y: '20%' },
    { Icon: Bell, delay: 1, duration: 10, x: '80%', y: '15%' },
    { Icon: BookOpen, delay: 0.5, duration: 9, x: '15%', y: '70%' },
    { Icon: Layers, delay: 1.5, duration: 7, x: '85%', y: '65%' },
  ];

  return (
    <section id="naxus" ref={ref} className="relative py-32 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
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

        {floatingIcons.map(({ Icon, delay, duration, x, y }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.15, 0.3, 0.15],
              y: [0, -25, 0],
              x: [0, 10, 0],
              rotate: [0, 8, -8, 0],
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
            <Icon size={36} className="text-[#334EA6]/25" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          className="text-5xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            ease: "easeOut"
          }}
        >
          Naxus - Our First Product
        </motion.h2>

        <motion.p
          className="text-2xl text-gray-700 mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: "easeOut"
          }}
        >
          Simplifying cross-border learning.
        </motion.p>

        <motion.div
          className="max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            delay: 0.3,
            ease: "easeOut"
          }}
        >
          <p className="text-lg text-gray-600 leading-relaxed mb-3">
            Juggling multiple portals and comparing courses manually is frustrating.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed font-semibold">
            Naxus unifies courses, schedules, and notifications - making planning effortless.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            delay: 0.45,
            ease: "easeOut"
          }}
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
