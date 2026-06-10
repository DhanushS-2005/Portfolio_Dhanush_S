import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGithub, FaMobileAlt, FaJava
} from 'react-icons/fa'
import { SiTailwindcss, SiSpringboot, SiMysql, SiJquery } from 'react-icons/si'
import { BsFiletypeJson } from 'react-icons/bs'
import { FiCode } from 'react-icons/fi'
import data from '../data/portfolio.json'

const iconMap = {
  FaHtml5: { icon: FaHtml5, color: '#E34F26' },
  FaCss3Alt: { icon: FaCss3Alt, color: '#1572B6' },
  FaJs: { icon: FaJs, color: '#F7DF1E' },
  FaReact: { icon: FaReact, color: '#61DAFB' },
  FaBootstrap: { icon: FaBootstrap, color: '#7952B3' },
  SiTailwindcss: { icon: SiTailwindcss, color: '#38B2AC' },
  SiJquery: { icon: SiJquery, color: '#0769AD' },
  FaGithub: { icon: FaGithub, color: '#f0f6fc' },
  SiJson: { icon: BsFiletypeJson, color: '#10B981' },
  FaMobileAlt: { icon: FaMobileAlt, color: '#8B5CF6' },
  SiVisualstudiocode: { icon: FiCode, color: '#007ACC' },
  FaJava: { icon: FaJava, color: '#007396' },
  SiSpringboot: { icon: SiSpringboot, color: '#6DB33F' },
  SiMysql: { icon: SiMysql, color: '#4479A1' },
}

const categories = ['all', 'core', 'framework', 'tools', 'design']

export default function Skills({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const filtered = activeCategory === 'all'
    ? data.skills
    : data.skills.filter(s => s.category === activeCategory)

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-900' : 'bg-white'}`}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-3"
          style={{ background: 'radial-gradient(circle, #6171f6 0%, transparent 70%)' }} />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-cyan-500/30 text-cyan-400 mb-4"
            style={{ background: 'rgba(6,182,212,0.1)' }}>
            My Arsenal
          </span>
          <h2 className="section-title gradient-text-cyan">Skills & Technologies</h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30'
                  : darkMode
                    ? 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filtered.map((skill, i) => {
            const iconEntry = iconMap[skill.icon]
            const Icon = iconEntry?.icon
            const color = iconEntry?.color || skill.color

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className={`group relative rounded-2xl p-6 cursor-default overflow-hidden ${
                  darkMode
                    ? 'bg-white/3 border border-white/5 hover:border-white/15 hover:bg-white/6'
                    : 'bg-white border border-slate-100 shadow-md hover:shadow-xl'
                } transition-all duration-400`}
              >
                {/* Glow bg on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl"
                  style={{ background: color }}
                />

                {/* Icon */}
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${color}18` }}
                  >
                    {Icon ? <Icon style={{ color }} size={24} /> : <span>{skill.name[0]}</span>}
                  </div>
                  <div>
                    <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>{skill.name}</h3>
                    <span className={`text-xs capitalize px-2 py-0.5 rounded-full mt-1 inline-block ${
                      darkMode ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500'
                    }`}>{skill.category}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className={`h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-white/5' : 'bg-slate-100'}`}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ delay: 0.3 + i * 0.05, duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
                <div className={`flex justify-between mt-2 text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  <span>Proficiency</span>
                  <span style={{ color }} className="font-semibold">{skill.level}%</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
