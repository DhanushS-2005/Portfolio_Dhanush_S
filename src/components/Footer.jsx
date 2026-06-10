import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi'
import data from '../data/portfolio.json'

const navLinks = ['About', 'Skills', 'Projects', 'Terminal', 'Contact']

export default function Footer({ darkMode }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className={`relative ${darkMode ? 'bg-dark-900 border-t border-white/5' : 'bg-white border-t border-slate-100'}`}>
      {/* Top gradient line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #6171f6, #8B5CF6, #EC4899, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg, #6171f6, #EC4899)' }}>
                DS
              </div>
              <span className={`font-bold font-display text-xl ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Dhanush<span className="gradient-text">.</span>
              </span>
            </div>
            <p className={`text-sm leading-relaxed max-w-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              A passionate frontend developer crafting beautiful, performant web experiences with React and modern CSS.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: FiGithub, href: data.personal.github, label: 'GitHub' },
                { icon: FiLinkedin, href: data.personal.linkedin, label: 'LinkedIn' },
                { icon: FiMail, href: `mailto:${data.personal.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className={`p-2.5 rounded-lg transition-all ${
                    darkMode ? 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10' : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={`font-semibold mb-5 font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                    className={`text-sm transition-colors hover:text-violet-400 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
                  >
                    → {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Status */}
          <div>
            <h4 className={`font-semibold mb-5 font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>Current Status</h4>
            <div className={`rounded-xl p-5 mb-4 ${darkMode ? 'bg-green-400/5 border border-green-400/15' : 'bg-green-50 border border-green-200'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Available for work</span>
              </div>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Open to Frontend Developer roles, internships, and freelance opportunities.
              </p>
            </div>
            <div className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              <div className="mb-1">📍 {data.personal.location}</div>
              <div>📧 {data.personal.email}</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${darkMode ? 'border-white/5' : 'border-slate-100'}`}>
          <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
            © {new Date().getFullYear()} Dhanush S. Built with{' '}
            <FiHeart className="inline text-pink-400 mx-0.5" size={12} />
            using React & Tailwind CSS.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex gap-2 flex-wrap justify-center">
              {['React', 'Tailwind', 'Framer Motion'].map(t => (
                <span key={t} className={`text-xs px-2.5 py-1 rounded-full ${darkMode ? 'bg-white/5 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                  {t}
                </span>
              ))}
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-lg text-white flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6)' }}
              aria-label="Back to top"
            >
              <FiArrowUp size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
