import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import data from '../data/portfolio.json'

const iconEmoji = {
  graduation: '🎓',
  code: '💻',
  bolt: '⚡',
  react: '⚛️',
  rocket: '🚀',
  star: '⭐',
}

export default function Timeline({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section
      id="timeline"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-800' : 'bg-slate-50'}`}
    >
      {/* Decorative orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #8B5CF6, transparent 70%)' }} />

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-pink-500/30 text-pink-400 mb-4"
            style={{ background: 'rgba(236,72,153,0.1)' }}>
            My Journey
          </span>
          <h2 className="section-title gradient-text">Learning Journey</h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            The milestones that shaped my development as a frontend engineer
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center line */}
          <motion.div
  className="
    absolute left-10 top-0 w-0.5
    md:left-1/2 md:-translate-x-1/2
  "
            style={{ background: 'linear-gradient(to bottom, #6171f6, #8B5CF6, #EC4899, #06B6D4, #10B981, #F59E0B)' }}
            initial={{ height: 0 }}
            animate={inView ? { height: '100%' } : {}}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />

          {data.timeline.map((item, i) => {
            const isLeft = i % 2 === 0

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                className={`
                  relative flex items-start mb-10
                  md:items-center
                  ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}
                `}
              >
                {/* Card */}
                <div
                    className={`
                      w-full pl-16
                      md:w-5/12
                      md:pl-0
                      ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"}
                    `}
                  >
                  <motion.div
                    whileHover={{ scale: 1.03, y: -3 }}
                    className={`relative rounded-2xl p-6 group cursor-default transition-all duration-300 ${
                      darkMode
                        ? 'bg-white/3 border border-white/5 hover:border-white/15'
                        : 'bg-white shadow-lg hover:shadow-xl border border-slate-100'
                    }`}
                  >
                    {/* Top accent */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}40)` }} />

                    {/* Year badge */}
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 text-white"
                      style={{ background: item.color }}>
                      {item.year}
                    </span>
                    <h3 className={`font-bold text-base mb-2 font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {item.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* Center icon */}
                <div
                    className="
                      absolute left-4 top-4
                      md:left-1/2 md:-translate-x-1/2
                      z-10
                    "
                  >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-dark-800"
                    style={{ background: `radial-gradient(circle, ${item.color}, ${item.color}80)`, boxShadow: `0 0 20px ${item.color}60` }}
                  >
                    {iconEmoji[item.icon]}
                  </motion.div>
                </div>

                {/* Empty spacer */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
