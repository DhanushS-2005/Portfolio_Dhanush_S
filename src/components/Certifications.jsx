import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiX, FiAward } from 'react-icons/fi'
import data from '../data/portfolio.json'

const certColors = {
  freeCodeCamp: { bg: '#0A0A23', accent: '#F3F4F6' },
  Udemy: { bg: '#A435F0', accent: '#fff' },
  Coursera: { bg: '#0056D2', accent: '#fff' },
}

function CertModal({ cert, onClose, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 30 }}
        onClick={e => e.stopPropagation()}
        className={`relative max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl ${
          darkMode ? 'border border-white/10' : ''
        }`}
      >
        {/* Certificate preview */}
        <div className="p-12 text-center relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${cert.color}dd, ${cert.color}99)` }}>
          {/* Decorative elements */}
          <div className="absolute top-4 left-4 w-20 h-20 rounded-full opacity-20"
            style={{ border: '2px solid rgba(255,255,255,0.5)' }} />
          <div className="absolute bottom-4 right-4 w-32 h-32 rounded-full opacity-10"
            style={{ border: '3px solid rgba(255,255,255,0.5)' }} />

          <div className="text-5xl mb-4">{cert.icon}</div>
          <h3 className="text-xl font-bold text-white font-display mb-2">{cert.title}</h3>
          <p className="text-white/80 text-sm mb-1">Issued by {cert.issuer}</p>
          <p className="text-white/60 text-xs">Completed {cert.date}</p>

          {/* Seal */}
          <div className="mt-6 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-white/30"
              style={{ background: 'rgba(255,255,255,0.15)' }}>
              <FiAward size={24} className="text-white" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-6 text-center ${darkMode ? 'bg-dark-700' : 'bg-white'}`}>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            This certificate validates proficiency in <strong className={darkMode ? 'text-white' : 'text-slate-800'}>{cert.title}</strong>
          </p>
        </div>

        <button onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors">
          <FiX size={16} />
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Certifications({ darkMode }) {
  const [selected, setSelected] = useState(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      id="certifications"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-900' : 'bg-white'}`}
    >
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-amber-500/30 text-amber-400 mb-4"
            style={{ background: 'rgba(245,158,11,0.1)' }}>
            Achievements
          </span>
          <h2 className="section-title" style={{
            background: 'linear-gradient(135deg, #F59E0B, #F97316)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Certifications
          </h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Recognized credentials that validate my frontend development skills
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.03 }}
              onClick={() => setSelected(cert)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                darkMode
                  ? 'border border-white/5 hover:border-white/15'
                  : 'border border-slate-100 shadow-lg hover:shadow-2xl'
              } transition-all duration-400`}
            >
              {/* Top section */}
              <div className="h-36 flex flex-col items-center justify-center relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${cert.color}ee, ${cert.color}bb)` }}>
                <div className="text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300">{cert.icon}</div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ background: 'radial-gradient(circle at center, rgba(255,255,255,0.5), transparent)' }} />
              </div>

              {/* Content */}
              <div className={`p-5 ${darkMode ? 'bg-white/3' : 'bg-white'}`}>
                <h3 className={`font-bold text-sm mb-1 font-display leading-snug ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {cert.title}
                </h3>
                <p className={`text-xs mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{cert.issuer}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${darkMode ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                    {cert.date}
                  </span>
                  <span className="text-xs text-amber-400 font-medium group-hover:underline">View →</span>
                </div>
              </div>

              {/* Bottom glow */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                style={{ background: `linear-gradient(90deg, ${cert.color}, ${cert.color}40)` }} />
            </motion.div>
          ))}
        </div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className={`mt-12 rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center gap-6 ${
            darkMode
              ? 'bg-white/3 border border-white/5'
              : 'bg-slate-50 border border-slate-100 shadow-lg'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6)' }}>
            🎓
          </div>
          <div className="flex-1">
            <h3 className={`font-bold text-lg font-display mb-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {data.education[0].degree}
            </h3>
            <p className="text-violet-400 text-sm font-medium mb-1">{data.education[0].institution}</p>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {data.education[0].period} · {data.education[0].grade}
            </p>
            <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>{data.education[0].description}</p>
          </div>
          <div className="flex-shrink-0">
            <span className="px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6)' }}>
              {data.education[0].grade}
            </span>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <CertModal cert={selected} onClose={() => setSelected(null)} darkMode={darkMode} />
        )}
      </AnimatePresence>
    </section>
  )
}
