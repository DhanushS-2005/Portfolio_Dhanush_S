import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import data from '../data/portfolio.json'

export default function CurrentLearning({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      id="learning"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-800' : 'bg-slate-50'}`}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }} />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-amber-500/30 text-amber-400 mb-4"
            style={{ background: 'rgba(245,158,11,0.1)' }}>
            Always Growing
          </span>
          <h2 className="section-title" style={{
            background: 'linear-gradient(135deg, #F59E0B, #EC4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Currently Learning
          </h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            My active learning roadmap — skills I'm leveling up right now
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {data.currentLearning.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className={`group relative rounded-2xl p-7 cursor-default overflow-hidden ${
                darkMode
                  ? 'bg-white/3 border border-white/5 hover:border-white/15'
                  : 'bg-white border border-slate-100 shadow-lg hover:shadow-xl'
              } transition-all duration-400`}
            >
              {/* Colored top bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}60)` }} />

              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: `${item.color}20` }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className={`font-bold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>{item.title}</h3>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{item.description}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>Progress</span>
                  <span className="font-semibold" style={{ color: item.color }}>{item.progress}%</span>
                </div>
                <div className={`h-2 rounded-full overflow-hidden ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
                  <motion.div
                    className="h-full rounded-full relative"
                    style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}80)` }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${item.progress}%` } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 1.2, ease: 'easeOut' }}
                  >
                    {/* Shimmer */}
                    <div className="absolute inset-0 opacity-50"
                      style={{
                        background: 'linear-gradient(90deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
                        animation: 'shimmer 2s infinite',
                      }} />
                  </motion.div>
                </div>
              </div>

              {/* Status badge */}
              <div className="mt-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: item.color }} />
                <span className="text-xs" style={{ color: item.color }}>In Progress</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
