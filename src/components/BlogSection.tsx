import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb } from 'lucide-react';

interface BlogSectionProps {
  translations: any;
}

export const BlogSection = ({ translations }: BlogSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="blog" ref={ref} className="relative py-32 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [-100, 100, -100],
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#334EA6]/5 to-[#00C8FF]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            {translations.blog.title}
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            {translations.blog.subtitle}
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg mx-auto"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#334EA6]/10 to-[#00C8FF]/10 rounded-3xl group-hover:from-[#334EA6]/20 group-hover:to-[#00C8FF]/20 transition-all duration-300" />
              <div className="relative p-12 rounded-3xl bg-white/60 backdrop-blur-sm border border-white shadow-xl">
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="inline-flex p-6 rounded-full bg-gradient-to-br from-[#334EA6] to-[#00C8FF] mb-6 shadow-lg"
                >
                  <Lightbulb size={48} className="text-white" />
                </motion.div>
                <p className="text-xl text-gray-700 font-medium italic">
                  {translations.blog.comingSoon}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
