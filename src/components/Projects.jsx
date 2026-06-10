import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi'
import data from '../data/portfolio.json'

const allTechs = ['All', ...new Set(data.projects.flatMap(p => p.technologies))]

const techColors = {
  React: '#61DAFB', JavaScript: '#F7DF1E', HTML5: '#E34F26',
  CSS3: '#1572B6', Bootstrap: '#7952B3', 'Tailwind CSS': '#38B2AC',
  JSON: '#10B981', Python: '#3776AB', API: '#EC4899',
}

function ProjectCard({ project, darkMode, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      onClick={() => onClick(project)}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ${
        darkMode
          ? 'bg-white/3 border border-white/5 hover:border-white/15'
          : 'bg-white border border-slate-100 shadow-lg hover:shadow-2xl'
      }`}
    >
      {/* Project image placeholder */}
      <div
        className="h-48 relative overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${project.color}30, ${project.color}10)` }}
      >
        <div className="text-6xl">{
          project.id === 1 ? '🛡️' :
          project.id === 2 ? '📚' :
          project.id === 3 ? '🎬' :
          project.id === 4 ? '❓' :
          project.id === 5 ? '🎉' :
          project.id === 6 ? '🛍️' : '🏏'
        }</div>
        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            whileHover={{ scale: 1.1 }}
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <FiGithub size={18} />
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            whileHover={{ scale: 1.1 }}
            className="p-3 rounded-full text-white transition-colors"
            style={{ background: project.color }}
          >
            <FiExternalLink size={18} />
          </motion.a>
        </div>

        {project.featured && (
          <span className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6)' }}>
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className={`font-bold text-lg font-display group-hover:text-violet-400 transition-colors ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            {project.title}
          </h3>
        </div>
        <p className={`text-sm leading-relaxed mb-4 line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map(tech => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-medium border"
              style={{
                background: `${techColors[tech] || '#6171f6'}15`,
                color: techColors[tech] || '#6171f6',
                borderColor: `${techColors[tech] || '#6171f6'}30`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
    </motion.div>
  )
}

function ProjectModal({ project, onClose, darkMode }) {
  if (!project) return null
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 30 }}
          onClick={e => e.stopPropagation()}
          className={`relative max-w-2xl w-full rounded-2xl overflow-hidden ${
            darkMode ? 'bg-dark-700 border border-white/10' : 'bg-white'
          } shadow-2xl`}
        >
          {/* Header image */}
          <div className="h-56 flex items-center justify-center relative"
            style={{ background: `linear-gradient(135deg, ${project.color}40, ${project.color}15)` }}>
            <div className="text-8xl">{
              project.id === 1 ? '🛡️' : project.id === 2 ? '📚' : project.id === 3 ? '🎬' :
              project.id === 4 ? '❓' : project.id === 5 ? '🎉' : project.id === 6 ? '🛍️' : '🏏'
            }</div>
          </div>

          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors">
            <FiX size={18} />
          </button>

          {/* Content */}
          <div className="p-8">
            {project.featured && (
              <span className="px-3 py-1 rounded-full text-xs font-bold text-white mb-4 inline-block"
                style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6)' }}>
                Featured Project
              </span>
            )}
            <h2 className={`text-2xl font-bold font-display mb-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {project.title}
            </h2>
            <p className={`leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {project.longDescription}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map(tech => (
                <span key={tech} className="px-3 py-1.5 rounded-lg text-xs font-semibold border"
                  style={{ background: `${techColors[tech] || '#6171f6'}15`, color: techColors[tech] || '#6171f6', borderColor: `${techColors[tech] || '#6171f6'}30` }}>
                  {tech}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 btn-outline px-6 py-2.5 text-sm">
                <FiGithub /> GitHub
              </a>
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 btn-primary px-6 py-2.5 text-sm">
                <span><FiExternalLink className="inline mr-1" />Live Demo</span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Projects({ darkMode }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  const filtered = filter === 'All'
    ? data.projects
    : data.projects.filter(p => p.technologies.includes(filter))

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-900' : 'bg-white'}`}
    >
      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest border border-green-500/30 text-green-400 mb-4"
            style={{ background: 'rgba(16,185,129,0.1)' }}>
            My Work
          </span>
          <h2 className="section-title gradient-text-green">Featured Projects</h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            A showcase of the projects I've built, ranging from web apps to UI clones
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {allTechs.slice(0, 10).map(tech => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === tech
                  ? 'text-white shadow-lg'
                  : darkMode ? 'bg-white/5 text-slate-400 hover:text-white border border-white/5' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              style={filter === tech ? { background: techColors[tech] || 'linear-gradient(135deg, #6171f6, #8B5CF6)' } : {}}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                darkMode={darkMode}
                onClick={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          darkMode={darkMode}
        />
      )}
    </section>
  )
}
