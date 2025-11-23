import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Calendar, Bell, BookOpen, Users2, Globe2, Layout } from 'lucide-react';

interface NaxusSectionProps {
  translations: any;
}

export const NaxusSection = ({ translations }: NaxusSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const floatingFeatures = [
    { Icon: Calendar, delay: 0, x: '15%', y: '20%' },
    { Icon: Bell, delay: 0.5, x: '82%', y: '25%' },
    { Icon: BookOpen, delay: 1, x: '10%', y: '75%' },
    { Icon: Users2, delay: 1.5, x: '85%', y: '70%' },
    { Icon: Globe2, delay: 0.7, x: '50%', y: '15%' },
  ];

  return (
    <section
      ref={ref}
      className="relative py-32 bg-gradient-to-br from-white via-cyan-50/20 to-blue-50/30 overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-[#00C8FF]/10 to-transparent rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/3 -right-32 w-[500px] h-[500px] bg-gradient-to-tl from-[#334EA6]/10 to-transparent rounded-full blur-3xl"
        />

        {floatingFeatures.map(({ Icon, delay, x, y }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.15, 0.35, 0.15],
              y: [0, -25, 0],
              x: [0, 10, 0],
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 8 + index,
              repeat: Infinity,
              delay,
              ease: "easeInOut"
            }}
            className="absolute hidden lg:block"
            style={{ left: x, top: y }}
          >
            <Icon size={32} className="text-[#00C8FF]/40" />
          </motion.div>
        ))}

        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute left-[25%] top-[35%] hidden md:block"
        >
          <svg width="60" height="60" viewBox="0 0 60 60" className="opacity-30">
            <rect x="10" y="10" width="40" height="40" rx="8" fill="#334EA6" opacity="0.2" />
            <rect x="15" y="15" width="30" height="8" rx="2" fill="#00C8FF" opacity="0.4" />
            <rect x="15" y="26" width="30" height="8" rx="2" fill="#00C8FF" opacity="0.4" />
            <rect x="15" y="37" width="30" height="8" rx="2" fill="#00C8FF" opacity="0.4" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute -inset-4 bg-gradient-to-r from-[#334EA6]/20 to-[#00C8FF]/20 rounded-2xl blur-xl"
              />
              <div className="relative bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl border border-[#00C8FF]/30 shadow-lg">
                <Layout className="inline-block mr-2 text-[#00C8FF]" size={24} />
                <span className="text-[#334EA6] font-semibold text-lg">Introducing</span>
              </div>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
              Naxus
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-700 font-semibold mb-8"
          >
            The unified academic dashboard for the Across Alliance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="max-w-3xl mx-auto mb-10"
          >
            <p className="text-lg text-gray-600 leading-relaxed">
              Students often juggle multiple university portals, scattered deadlines, and inconsistent updates.
              Naxus brings everything together—courses, events, notifications, and cross-border opportunities—into
              one intelligent, role-adaptive dashboard.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative flex items-center gap-2">
                Explore Naxus
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight size={20} />
                </motion.span>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 relative"
        >
          <div className="relative bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200/50">
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 20px rgba(51, 78, 166, 0.1)',
                  '0 0 40px rgba(0, 200, 255, 0.2)',
                  '0 0 20px rgba(51, 78, 166, 0.1)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                { icon: Calendar, label: 'Unified Calendar', color: 'from-[#334EA6] to-[#00C8FF]' },
                { icon: Bell, label: 'Smart Notifications', color: 'from-[#00C8FF] to-[#334EA6]' },
                { icon: Globe2, label: 'Cross-Border Opportunities', color: 'from-[#334EA6] to-[#00C8FF]' },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-md`}>
                    <feature.icon size={24} className="text-white" />
                  </div>
                  <p className="text-gray-800 font-semibold text-center">{feature.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
