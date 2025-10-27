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
      description: 'Like the eternal principles that guide heroes, we believe technology must serve a higher purpose — creating tools that uplift and empower.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      Icon: Scale,
      label: 'Karma',
      subtitle: 'Action with Intention',
      description: 'Every line of code, every feature we build is an action with consequence. We craft with care, knowing our work shapes futures.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      Icon: BookHeart,
      label: 'Vidya',
      subtitle: 'Knowledge & Wisdom',
      description: 'In ancient wisdom, knowledge was sacred. We honor this by making learning accessible, meaningful, and transformative for all.',
      color: 'from-rose-500 to-pink-500'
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
              initial={{ opacity: 0, y: 50, rotateY: -30 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                y: -15,
                scale: 1.05,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="relative group perspective-1000"
            >
              <motion.div
                className="absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${value.color.includes('amber') ? 'rgba(251, 146, 60, 0.4)' : value.color.includes('blue') ? 'rgba(59, 130, 246, 0.4)' : 'rgba(244, 63, 94, 0.4)'}, transparent)`
                }}
              />

              <div className="relative h-full p-8 rounded-3xl border-2 border-gray-100 group-hover:border-transparent transition-all duration-500 bg-gradient-to-br from-white via-gray-50/50 to-white shadow-lg group-hover:shadow-2xl overflow-hidden">
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(135deg, ${value.color.includes('amber') ? 'rgba(251, 191, 36, 0.05)' : value.color.includes('blue') ? 'rgba(59, 130, 246, 0.05)' : 'rgba(244, 63, 94, 0.05)'}, transparent)`
                  }}
                />

                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <motion.div
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  >
                    <value.Icon size={128} />
                  </motion.div>
                </div>

                <motion.div
                  whileHover={{
                    scale: [1, 1.2, 1.1],
                    rotate: [0, -10, 10, -5, 0]
                  }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${value.color} mb-6 shadow-xl relative z-10`}
                >
                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.3
                    }}
                  >
                    <value.Icon size={36} className="text-white" />
                  </motion.div>
                </motion.div>

                <motion.h3
                  className="text-2xl font-bold text-gray-900 mb-2"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {value.label}
                </motion.h3>

                <motion.p
                  className={`text-sm font-semibold mb-4 bg-gradient-to-r ${value.color} bg-clip-text text-transparent`}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                >
                  {value.subtitle}
                </motion.p>

                <motion.p
                  className="text-gray-600 leading-relaxed"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2, delay: 0.1 }}
                >
                  {value.description}
                </motion.p>

                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r"
                  style={{
                    background: `linear-gradient(to right, ${value.color.includes('amber') ? '#f59e0b, #fb923c' : value.color.includes('blue') ? '#3b82f6, #06b6d4' : '#f43f5e, #ec4899'})`
                  }}
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
