import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gem, Scale, BookHeart } from 'lucide-react';

interface GoalSectionProps {
  translations: any;
}

export const GoalSection = ({ translations }: GoalSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      Icon: Gem,
      label: 'Dharma',
      subtitle: 'Righteous Purpose',
      description: 'Technology guided by purpose, creating tools that truly serve and empower.',
      color: 'from-[#334EA6] to-[#00C8FF]'
    },
    {
      Icon: Scale,
      label: 'Karma',
      subtitle: 'Action with Intention',
      description: 'Every line of code crafted with care, shaping meaningful futures.',
      color: 'from-[#334EA6] to-[#00C8FF]'
    },
    {
      Icon: BookHeart,
      label: 'Vidya',
      subtitle: 'Knowledge & Wisdom',
      description: 'Making learning accessible, transformative, and meaningful for everyone.',
      color: 'from-[#334EA6] to-[#00C8FF]'
    }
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
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We craft intelligent platforms that bring learners, educators, and innovators closer together through harmony between people, purpose, and progress.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {values.map((value, index) => (
            <motion.div
              key={value.label}
              initial={{ opacity: 0, y: 50 }}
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

                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${value.color} mb-6 shadow-lg relative z-10`}>
                  <value.Icon size={32} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {value.label}
                </h3>

                <p className={`text-sm font-semibold mb-4 bg-gradient-to-r ${value.color} bg-clip-text text-transparent`}>
                  {value.subtitle}
                </p>

                <p className="text-gray-600 leading-relaxed text-sm">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
