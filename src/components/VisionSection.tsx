import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Users2, Zap } from 'lucide-react';

interface VisionSectionProps {
  translations: any;
}

export const VisionSection = ({ translations }: VisionSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    { Icon: Heart, label: 'Empathy', description: 'Technology that understands', color: 'from-[#334EA6] to-[#00C8FF]' },
    { Icon: Users2, label: 'Inclusion', description: 'Platforms for everyone', color: 'from-[#00C8FF] to-cyan-400' },
    { Icon: Zap, label: 'Progress', description: 'Innovation with purpose', color: 'from-[#334EA6] to-blue-400' }
  ];

  return (
    <section id="vision" ref={ref} className="relative py-32 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 overflow-hidden">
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
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full blur-3xl"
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
            {translations.vision.title}
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            {translations.vision.subtitle}
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-4">
            {translations.vision.description}
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed mb-6">
            {translations.vision.belief}
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xl italic text-[#00C8FF] font-medium"
          >
            "{translations.vision.quote}"
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {values.map((value, index) => (
            <motion.div
              key={value.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-300 border border-white/40" />
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${value.color.includes('334EA6') ? 'rgba(51, 78, 166, 0.1)' : 'rgba(0, 200, 255, 0.1)'} 0%, transparent 100%)`
                }}
              />
              <div className="relative p-10 flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${value.color} mb-6 shadow-lg`}
                >
                  <value.Icon size={36} className="text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.label}</h3>
                <p className="text-gray-600 text-base">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
