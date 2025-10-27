import { motion } from 'framer-motion';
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

  useEffect(() => {
    fetch('/founders.json')
      .then(res => res.json())
      .then(data => setFounders(data))
      .catch(err => console.error('Error loading founders:', err));
  }, []);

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6] to-[#00C8FF] rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
              <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 group-hover:border-transparent group-hover:shadow-2xl transition-all duration-300">
                <div className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-[#334EA6] to-[#00C8FF] flex items-center justify-center mb-6 shadow-lg"
                  >
                    <User size={60} className="text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{founder.name}</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {founder.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-[#334EA6] rounded-full text-sm font-medium hover:from-[#334EA6] hover:to-[#00C8FF] hover:text-white transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
