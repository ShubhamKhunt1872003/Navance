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
    { Icon: Heart, label: 'Empathy' },
    { Icon: Users2, label: 'Inclusion' },
    { Icon: Zap, label: 'Progress' }
  ];

  return (
    <section id="vision" ref={ref} className="relative py-32 bg-white overflow-hidden">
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
            {translations.vision.title}
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-8">
            {translations.vision.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {translations.vision.description}
          </p>
        </motion.div>

        <div className="flex justify-center items-center gap-12 mt-20">
          {values.map((value, index) => (
            <motion.div
              key={value.label}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.8, 1, 1, 0.8],
                y: [20, 0, 0, -20]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                delay: index * 2,
                ease: "easeInOut"
              }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex p-6 rounded-2xl bg-gradient-to-br from-[#334EA6] to-[#00C8FF] shadow-lg mb-4">
                <value.Icon size={48} className="text-white" />
              </div>
              <p className="text-xl font-semibold text-gray-900">{value.label}</p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0, 0, 1, 1, 1],
              scale: [0.5, 0.5, 0.5, 1.2, 1.1, 1]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: 4,
              ease: "easeInOut"
            }}
            className="absolute"
          >
            <div className="flex flex-col items-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">
                NAVANCE
              </div>
              <p className="text-sm text-gray-600 mt-2">Navigate + Advance</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
