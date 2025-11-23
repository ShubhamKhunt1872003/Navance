import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Bell, Globe, Users, Zap, Shield } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    {
      icon: BookOpen,
      title: 'Unified Courses',
      description: 'Access all your courses from MIT, Stanford, Harvard and more in one dashboard',
      stat: '10+ Universities',
      color: '#334EA6'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'AI-powered calendar that syncs across different academic systems automatically',
      stat: 'Real-time Sync',
      color: '#00C8FF'
    },
    {
      icon: Bell,
      title: 'Instant Alerts',
      description: 'Get notified about deadlines, grade updates, and announcements immediately',
      stat: 'Push Notifications',
      color: '#334EA6'
    },
    {
      icon: Globe,
      title: 'Cross-border Ready',
      description: 'Seamlessly manage international academic programs with timezone intelligence',
      stat: 'Global Support',
      color: '#00C8FF'
    },
  ];

  const highlights = [
    { icon: Users, label: '500+ Students', sublabel: 'Already using NEXUS' },
    { icon: Zap, label: '50% Time Saved', sublabel: 'On admin tasks' },
    { icon: Shield, label: '100% Secure', sublabel: 'Your data encrypted' },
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
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -12, scale: 1.03 }}
              onHoverStart={() => setHoveredFeature(index)}
              onHoverEnd={() => setHoveredFeature(null)}
              className="relative group cursor-pointer"
            >
              <div className="relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-xl p-6 border border-[#334EA6]/30 shadow-xl hover:shadow-2xl transition-all h-full overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/0 to-[#00C8FF]/0 group-hover:from-[#334EA6]/10 group-hover:to-[#00C8FF]/10 rounded-xl transition-all"
                  animate={hoveredFeature === index ? {
                    background: [
                      'linear-gradient(135deg, rgba(51,78,166,0.1) 0%, rgba(0,200,255,0.1) 100%)',
                      'linear-gradient(135deg, rgba(0,200,255,0.15) 0%, rgba(51,78,166,0.15) 100%)',
                      'linear-gradient(135deg, rgba(51,78,166,0.1) 0%, rgba(0,200,255,0.1) 100%)',
                    ]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                ></motion.div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      animate={{
                        rotate: hoveredFeature === index ? [0, 5, -5, 0] : 0,
                        scale: hoveredFeature === index ? [1, 1.1, 1] : 1,
                      }}
                      transition={{
                        duration: 0.5,
                      }}
                      className="inline-flex p-3 bg-gradient-to-br from-[#334EA6] to-[#00C8FF] rounded-lg"
                    >
                      <feature.icon className="text-white" size={24} />
                    </motion.div>
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={hoveredFeature === index ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                      className="text-xs font-semibold text-[#00C8FF] bg-[#00C8FF]/10 px-2 py-1 rounded-full"
                    >
                      {feature.stat}
                    </motion.span>
                  </div>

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
                  animate={hoveredFeature === index ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.3 }}
                ></motion.div>

                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl"
                  style={{ backgroundColor: feature.color }}
                  initial={{ opacity: 0 }}
                  animate={hoveredFeature === index ? { opacity: 0.1 } : { opacity: 0 }}
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-gray-800/40 to-gray-900/40 backdrop-blur-sm rounded-2xl border border-[#334EA6]/30 p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                    className="inline-flex p-4 bg-gradient-to-br from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full mb-4"
                  >
                    <highlight.icon className="text-[#00C8FF]" size={32} />
                  </motion.div>
                  <div className="text-2xl font-bold text-white mb-1">{highlight.label}</div>
                  <div className="text-sm text-gray-400">{highlight.sublabel}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="text-center"
            >
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Join hundreds of students who have simplified their academic life. Start managing your cross-border education seamlessly.
              </p>
              <motion.button
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-bold text-xl shadow-2xl relative overflow-hidden group"
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                ></motion.div>
                <span className="relative">Get Early Access</span>
                <motion.div
                  className="relative"
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ArrowRight size={24} />
                </motion.div>
              </motion.button>
              <p className="text-gray-500 text-sm mt-4">Limited spots available for beta testers</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
