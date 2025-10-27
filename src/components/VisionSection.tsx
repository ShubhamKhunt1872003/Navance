import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Globe2, Users2 } from 'lucide-react';

interface VisionSectionProps {
  translations: any;
}

export const VisionSection = ({ translations }: VisionSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const cards = [
    {
      icon: Sparkles,
      title: translations.vision.cards.personalization,
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Globe2,
      title: translations.vision.cards.accessibility,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users2,
      title: translations.vision.cards.collaboration,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="vision" ref={ref} className="relative py-32 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#002BFF]/20 to-[#00C8FF]/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-[#002BFF] to-[#00C8FF] bg-clip-text text-transparent mb-6">
            {translations.vision.title}
          </h2>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            {translations.vision.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-xl" />
              <div className="relative p-8 flex flex-col items-center gap-6">
                <div className={`p-6 rounded-full bg-gradient-to-br ${card.color} shadow-lg`}>
                  <card.icon size={40} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{card.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
