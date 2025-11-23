import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Network, LayoutDashboard, ArrowRight } from 'lucide-react';

export const NaxusSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      Icon: Brain,
      title: 'AI-Powered Course Comparison',
      description: 'Intelligent algorithms match and compare courses across universities, providing data-driven recommendations.'
    },
    {
      Icon: Network,
      title: 'Cross-University Study Management',
      description: 'Unified platform for managing courses, credits, and schedules across multiple institutions seamlessly.'
    },
    {
      Icon: LayoutDashboard,
      title: 'Role-Adaptive Dashboard',
      description: 'Personalized interface with smart notifications tailored to students, advisors, and administrators.'
    }
  ];

  return (
    <section id="nexus" ref={ref} className="relative py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-[#334EA6]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-[#00C8FF]/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            NEXUS
          </h2>
          <p className="text-xl text-[#334EA6] font-semibold mb-6">
            Simplifying cross-border learning
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A unified platform that brings together courses, schedules, and notifications from multiple universities into one intelligent system.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.1,
              }}
              className="relative group"
            >
              <div className="h-full p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 hover:border-[#334EA6]/30 transition-all duration-300 hover:shadow-lg">
                <div className="mb-6">
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] shadow-md">
                    <feature.Icon size={32} className="text-white" strokeWidth={2} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore NEXUS
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
