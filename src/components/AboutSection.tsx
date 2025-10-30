import { motion, useAnimationControls } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { User, Linkedin, Mail, Github } from 'lucide-react';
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
        setFounders([...data, ...data, ...data]);
      })
      .catch(err => console.error('Error loading founders:', err));
  }, []);

  useEffect(() => {
    if (founders.length > 0) {
      const cardWidth = 400 + 32;
      const totalWidth = cardWidth * (founders.length / 3);
      controls.start({
        x: [0, -totalWidth],
        transition: {
          x: {
            duration: 20,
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

        <div className="relative mt-16 overflow-hidden cursor-grab active:cursor-grabbing">
          <motion.div
            className="flex gap-8"
            animate={controls}
            drag="x"
            dragConstraints={{ left: -400 * 5 * 2, right: 0 }}
            dragElastic={0.1}
            style={{ width: 'fit-content' }}
            onDragStart={() => controls.stop()}
            onDragEnd={() => {
              const cardWidth = 400 + 32;
              const totalWidth = cardWidth * (founders.length / 3);
              controls.start({
                x: [0, -totalWidth],
                transition: {
                  x: {
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  },
                },
              });
            }}
            onHoverStart={() => controls.stop()}
            onHoverEnd={() => {
              const cardWidth = 400 + 32;
              const totalWidth = cardWidth * (founders.length / 3);
              controls.start({
                x: [0, -totalWidth],
                transition: {
                  x: {
                    duration: 20,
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
                className="flex-shrink-0 w-[400px] group"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:border-[#334EA6] hover:shadow-xl transition-all duration-300 h-full">
                  <div className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-[#334EA6] to-[#00C8FF] flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow duration-300">
                      <img
                        src={founder.photo}
                        alt={founder.name}
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{founder.name}</h3>
                    <p className="text-sm text-[#334EA6] font-semibold mb-4">{founder.role}</p>

                    <div className="flex gap-3 mb-4">
                      {founder.linkedin && (
                        <a
                          href={founder.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#0077B5] flex items-center justify-center transition-all duration-300 group/icon"
                        >
                          <Linkedin size={20} className="text-gray-700 group-hover/icon:text-white transition-colors duration-300" />
                        </a>
                      )}
                      {founder.email && (
                        <a
                          href={`mailto:${founder.email}`}
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#334EA6] flex items-center justify-center transition-all duration-300 group/icon"
                        >
                          <Mail size={20} className="text-gray-700 group-hover/icon:text-white transition-colors duration-300" />
                        </a>
                      )}
                      {founder.github && (
                        <a
                          href={founder.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#181717] flex items-center justify-center transition-all duration-300 group/icon"
                        >
                          <Github size={20} className="text-gray-700 group-hover/icon:text-white transition-colors duration-300" />
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center">
                      {founder.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium group-hover:bg-gray-200 transition-colors duration-300"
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
