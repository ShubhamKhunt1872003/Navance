import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface AcrossProductLandingProps {
  onClose: () => void;
}

export const AcrossProductLanding = ({ onClose }: AcrossProductLandingProps) => {
  const problemRef = useRef(null);
  const solutionRef = useRef(null);
  const previewRef = useRef(null);

  const problemInView = useInView(problemRef, { once: true, margin: "-100px" });
  const solutionInView = useInView(solutionRef, { once: true, margin: "-100px" });
  const previewInView = useInView(previewRef, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <button
        onClick={onClose}
        className="fixed top-6 right-6 z-50 p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <X size={24} className="text-gray-700" />
      </button>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 pt-20 pb-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(51,78,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(51,78,166,0.05)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#334EA6]/20 via-[#00C8FF]/20 to-[#334EA6]/20 rounded-full blur-3xl"></div>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#334EA6]/20 to-[#00C8FF]/20 rounded-full text-[#00C8FF] font-semibold text-sm border border-[#00C8FF]/30">
              Welcome to Navance Across
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
          >
            One Login. <span className="bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">Every University</span>. Endless Opportunities.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed"
          >
            Navance Across connects students, professors, and admins across European universities through a single smart dashboard.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-bold text-xl shadow-2xl relative overflow-hidden group hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              const previewSection = document.querySelector('[data-preview-section]');
              previewSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            ></motion.div>
            <span className="relative">Experience the Dashboard</span>
            <ArrowRight size={24} className="relative" />
          </motion.button>
        </div>
      </section>

      <section ref={problemRef} className="relative py-32 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={problemInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              The Challenge: <span className="text-[#334EA6]">Education Across Borders, Disconnected by Systems</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={problemInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-16"
          >
            <p className="text-xl text-gray-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              In Europe's interconnected university network, every role faces digital friction:
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '👩‍🎓',
                  name: 'Sara',
                  role: 'Student',
                  challenge: 'Juggles multiple portals just to access her courses across Italy, Germany, and Slovenia.'
                },
                {
                  icon: '👨‍🏫',
                  name: 'Dr. Müller',
                  role: 'Professor',
                  challenge: 'Teaches in two universities, managing different credentials and tools for each class.'
                },
                {
                  icon: '🎓',
                  name: 'Alex',
                  role: 'PhD Scholar & Lecturer',
                  challenge: 'Switches daily between student and staff profiles — each with separate permissions and access.'
                },
              ].map((persona, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={problemInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50/50 rounded-2xl border border-blue-200/50"
                >
                  <div className="text-6xl mb-3">{persona.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{persona.name}</h3>
                  <p className="text-sm text-[#334EA6] font-semibold mb-4">{persona.role}</p>
                  <p className="text-gray-700 leading-relaxed">{persona.challenge}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={problemInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-xl font-semibold text-gray-900">
              The result? <span className="text-red-600">Lost time, scattered data, and frustration across every layer of academia.</span>
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={solutionRef} className="relative py-32 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(51,78,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(51,78,166,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              opacity: [0.3, 0.5, 0.3],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-0 right-0 w-[500px] h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tl from-[#00C8FF]/20 to-transparent rounded-full blur-3xl"></div>
          </motion.div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={solutionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              The Solution: <span className="bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent">One Dashboard for Every Role</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Navance Across unifies academic identities into one secure, smart dashboard.
              <br />
              <span className="font-semibold">Students, professors, and hybrid users can seamlessly switch roles, manage courses, and collaborate across universities — all from a single login.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={solutionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold text-white text-center mb-10">Feature Highlights:</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: '🌍', label: 'Unified Access', desc: 'All universities at your fingertips' },
                { icon: '🧠', label: 'AI Integrations', desc: 'Suggests the best-fit courses across universities and compares options using academic relevance, availability, and user preferences.' },
                { icon: '🔄', label: 'Role Switching', desc: 'Seamless transitions between student, teacher, admin' },
                { icon: '📊', label: 'Centralized Data', desc: 'Academic & administrative info in one place' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={solutionInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                  className="p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 backdrop-blur-sm text-center hover:border-[#00C8FF]/50 transition-colors"
                >
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h4 className="text-lg font-bold text-white mb-2">{feature.label}</h4>
                  <p className="text-gray-300 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={solutionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <button className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#334EA6] to-[#00C8FF] text-white rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-transform group">
              <span>Explore the Product</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <ArrowRight size={20} />
              </motion.div>
            </button>
          </motion.div>
        </div>
      </section>

      <section ref={previewRef} className="relative py-32 bg-white overflow-hidden" data-preview-section>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={previewInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Experience the <span className="text-[#334EA6]">Navance Across</span> Dashboard
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Here's a sneak peek of how simplicity meets power.
              <br />
              A single view to manage courses, roles, and data across universities.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={previewInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden border border-gray-200 shadow-2xl bg-gradient-to-br from-gray-900 to-slate-900">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="mb-8"
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-[#334EA6] to-[#00C8FF] rounded-full mx-auto flex items-center justify-center shadow-2xl">
                      <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                    </div>
                  </motion.div>
                  <p className="text-white text-2xl font-bold mb-2">Dashboard Preview</p>
                  <p className="text-gray-400">Coming Soon</p>
                </div>
              </div>
            </div>

            <motion.div
              animate={{
                y: [0, 10, 0],
                x: [0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-br from-[#334EA6]/30 to-[#00C8FF]/30 rounded-full blur-3xl"
            ></motion.div>
            <motion.div
              animate={{
                y: [0, -10, 0],
                x: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-to-br from-[#00C8FF]/30 to-[#334EA6]/30 rounded-full blur-3xl"
            ></motion.div>
          </motion.div>
        </div>
      </section>

      <footer className="relative bg-gray-900 text-white py-16 border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#334EA6] to-[#00C8FF] bg-clip-text text-transparent mb-4">Navance Across</h3>
              <p className="text-gray-400">
                Empowering seamless education across Europe.
              </p>
            </div>
            <div className="flex justify-end gap-8">
              <a href="#" className="text-gray-400 hover:text-[#00C8FF] transition-colors font-semibold">About</a>
              <a href="#" className="text-gray-400 hover:text-[#00C8FF] transition-colors font-semibold">Contact</a>
              <a href="#" className="text-gray-400 hover:text-[#00C8FF] transition-colors font-semibold">Privacy</a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 Navance Across. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
