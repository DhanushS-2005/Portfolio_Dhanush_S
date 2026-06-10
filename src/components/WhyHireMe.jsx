import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import data from '../data/portfolio.json'
import { FaDownload } from "react-icons/fa";

export default function WhyHireMe({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      id="hire"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-900' : 'bg-white'}`}
    >
      {/* Gradient bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5"
          style={{ background: 'radial-gradient(ellipse at center, #6171f6 0%, transparent 60%)' }} />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-violet-500/30 text-violet-400 mb-4"
            style={{ background: 'rgba(139,92,246,0.1)' }}>
            Why Choose Me
          </span>
          <h2 className="section-title gradient-text">Why Hire Me?</h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Here's what sets me apart as a frontend developer
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.strengths.map((strength, i) => (
            <motion.div
              key={strength.title}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, type: 'spring', stiffness: 100 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className={`group relative rounded-2xl p-8 text-center cursor-default overflow-hidden transition-all duration-400 ${
                darkMode
                  ? 'bg-white/3 border border-white/5 hover:border-white/15'
                  : 'bg-white border border-slate-100 shadow-lg hover:shadow-2xl'
              }`}
            >
              {/* Corner glow */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ background: strength.color }} />

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5 transition-transform duration-300"
                style={{ background: `${strength.color}20` }}
              >
                {strength.icon}
              </motion.div>

              <h3 className={`font-bold text-lg mb-3 font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {strength.title}
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {strength.description}
              </p>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${strength.color}, transparent)` }} />
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className={`mt-16 rounded-2xl p-10 text-center relative overflow-hidden ${darkMode ? 'border border-violet-500/20' : 'border border-violet-200'}`}
          style={{ background: darkMode ? 'linear-gradient(135deg, rgba(99,113,246,0.1), rgba(139,92,246,0.05))' : 'linear-gradient(135deg, rgba(99,113,246,0.05), rgba(139,92,246,0.02))' }}
        >
          <div className="absolute inset-0 opacity-10"
            style={{ background: 'radial-gradient(ellipse at center, #8B5CF6, transparent 60%)' }} />
          <h3 className={`text-2xl md:text-3xl font-bold font-display mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Ready to build something amazing together?
          </h3>
          <p className={`mb-8 max-w-lg mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            I'm actively looking for frontend developer opportunities. Let's connect and create something incredible!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary px-8 py-3"
            >
              <span>Let's Talk 🚀</span>
            </motion.button>
            <motion.a
  href={data.personal.resume}
  download
  whileHover={{ scale: 1.05, y: -3 }}
  whileTap={{ scale: 0.95 }}
  className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-pill overflow-hidden border border-white/10 backdrop-blur-xl"
  style={{ textDecoration: "none" }}
>
  {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500" />

  {/* Animated Shine */}
  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

  {/* Glow */}
  <div className="absolute inset-0 blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 bg-gradient-to-r from-violet-500 to-cyan-500" />

  {/* Content */}
  <div className="relative flex items-center gap-3 text-white">
    <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
      <FaDownload className="text-lg" />
    </div>

    <div className="flex flex-col items-start">
      <span className="font-semibold leading-none">
        Download CV
      </span>
      <span className="text-xs text-white/80 mt-1">
        PDF • Updated 2026
      </span>
    </div>
  </div>
</motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
