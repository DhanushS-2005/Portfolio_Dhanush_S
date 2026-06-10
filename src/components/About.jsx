import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiCode, FiTarget, FiHeart } from 'react-icons/fi'
import data from '../data/portfolio.json'

const stats = [
  { label: 'Projects Built', value: '7+', icon: '🚀' },
  { label: 'Technologies', value: '10+', icon: '⚙️' },
  { label: 'Months Learning', value: '36+', icon: '📚' },
  { label: 'Commits', value: '200+', icon: '💻' },
]

const cards = [
  {
    icon: FiCode,
    title: 'Who I Am',
    color: '#6171f6',
    content: "I'm a final-year CSE student and aspiring Java Full Stack Developer who's passionate about building scalable, user-centric web applications. I bridge the gap between intuitive frontend experiences and robust backend solutions.",
  },
  {
    icon: FiTarget,
    title: 'Career Objective',
    color: '#EC4899',
    content: data.personal.objective,
  },
  {
    icon: FiHeart,
    title: 'My Passion',
    color: '#10B981',
    content: "Full Stack Development is more than a skill — it's a craft. I enjoy every stage of the process: from designing intuitive user interfaces to building robust backend systems, from solving complex business logic to delivering scalable, end-to-end web applications.",
  },
]

export default function About({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-800' : 'bg-slate-50'}`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #06B6D4, transparent)' }} />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="inline-block mb-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-violet-500/30 text-violet-400"
              style={{ background: 'rgba(99,113,246,0.1)' }}>
              Get to know me
            </span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-title gradient-text">
            About Me
          </motion.h2>
          <motion.p variants={itemVariants} className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Java Full Stack Developer passionate about building scalable, high-performance web applications with modern technologies and clean, maintainable code.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {cards.map(({ icon: Icon, title, color, content }) => (
            <motion.div
              key={title}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`glass p-8 rounded-2xl relative overflow-hidden group cursor-default ${
                darkMode ? 'border border-white/5 hover:border-white/10' : 'bg-white shadow-lg hover:shadow-xl border border-slate-100'
              }`}
            >
              {/* Glow top */}
              <div className="absolute top-0 left-0 w-full h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}20` }}>
                <Icon size={22} style={{ color }} />
              </div>
              <h3 className={`text-lg font-bold mb-3 font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>{title}</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{content}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        
      </div>
    </section>
  )
}
