import { motion, useAnimationControls } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { User } from 'lucide-react';
import type { Founder } from '../types';

interface AboutSectionProps {
  translations: any;
}

export const AboutSection = ({ translations }: AboutSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [founders, setFounders] = useState<Founder[]>([]);
  const controls = useAnimationControls();

  useEffect(() => {
    fetch('/founders.json')
      .then(res => res.json())
      .then(data => {
        setFounders([...data, ...data]);
      })
      .catch(err => console.error('Error loading founders:', err));
  }, []);

  useEffect(() => {
    if (founders.length > 0) {
      controls.start({
        x: [0, -100 * founders.length / 2],
        transition: {
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        },
      });
    }
  }, [founders, controls]);

  return (
    <section id="about" ref={ref} className="relative py-32 bg-white overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-0 w-64 h-64 bg-gradient-to-br from-[#334EA6]/5 to-transparent rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-tl from-[#00C8FF]/5 to-transparent rounded-full blur-2xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-3">
            {translations.about.title}
          </h2>
          <p className="text-2xl text-[#334EA6] font-semibold mb-6">
            {translations.about.subtitle}
          </p>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
            {translations.about.description}
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl italic text-[#00C8FF] font-medium"
          >
            {translations.about.tagline}
          </motion.p>
        </motion.div>

        <div className="relative mt-16 overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={controls}
            style={{ width: 'fit-content' }}
            onHoverStart={() => controls.stop()}
            onHoverEnd={() => {
              controls.start({
                x: [controls.get().x as number, -100 * founders.length / 2],
                transition: {
                  x: {
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                  },
                },
              });
            }}
          >
            {founders.map((founder, index) => (
              <motion.div
                key={`${founder.name}-${index}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: (index % 5) * 0.1 }}
                className="flex-shrink-0 w-[480px] group cursor-pointer"
              >
                <div className="relative bg-white rounded-xl p-10 shadow-md border border-gray-200 hover:border-[#334EA6] hover:shadow-2xl transition-all duration-500 h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#334EA6] to-[#00C8FF] flex items-center justify-center mb-6 shadow-md group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                      <User size={56} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">{founder.name}</h3>
                    <p className="text-base text-[#334EA6] font-semibold mb-6">{founder.role}</p>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-blue-50 text-[#334EA6] rounded-lg text-sm font-medium border border-blue-100 group-hover:bg-blue-100 group-hover:border-[#334EA6] transition-all duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
