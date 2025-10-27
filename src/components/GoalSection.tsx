import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, Network, Sparkles } from 'lucide-react';

interface GoalSectionProps {
  translations: any;
}

export const GoalSection = ({ translations }: GoalSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { Icon: Lightbulb, label: 'Simplify', description: 'Making complex systems intuitive' },
    { Icon: Network, label: 'Connect', description: 'Bringing people together' },
    { Icon: Sparkles, label: 'Inspire', description: 'Creating meaningful experiences' }
  ];

  return (
    <section id="goal" ref={ref} className="relative py-32 bg-white overflow-hidden">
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
            {translations.goal.title}
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            {translations.goal.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-6">
            {translations.goal.description}
          </p>
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl italic text-[#00C8FF] font-medium"
          >
            {translations.goal.highlight}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {features.map(({ Icon, label, description }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/5 to-[#00C8FF]/5 rounded-3xl group-hover:from-[#334EA6]/10 group-hover:to-[#00C8FF]/10 transition-all duration-300" />
              <div className="relative p-8 rounded-3xl border border-gray-100 group-hover:border-[#334EA6]/30 transition-all duration-300 bg-white/50 backdrop-blur-sm">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-6 shadow-lg"
                >
                  <Icon size={32} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{label}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
