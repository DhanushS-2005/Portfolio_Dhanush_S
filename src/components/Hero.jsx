import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from 'react-icons/fi'
import data from '../data/portfolio.json'
import profileImg from "../assets/avatar.png";

const TYPING_TEXTS = data.personal.taglines

export default function Hero({ darkMode }) {
  const [typedText, setTypedText] = useState('')
  const [taglineIdx, setTaglineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const canvasRef = useRef(null)

  // Typing effect
  useEffect(() => {
    const current = TYPING_TEXTS[taglineIdx]
    let timeout

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      }, 80)
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => {
        setTypedText(current.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
      }, 40)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setTaglineIdx(i => (i + 1) % TYPING_TEXTS.length)
    }
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, taglineIdx])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const particles = []
    const PARTICLE_COUNT = 80

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: ['#6171f6', '#8B5CF6', '#EC4899', '#06B6D4'][Math.floor(Math.random() * 4)],
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()

        // Connect nearby particles
        particles.forEach(p2 => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.color
            ctx.globalAlpha = (1 - dist / 100) * 0.15
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
        ctx.globalAlpha = 1
      })
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: darkMode ? 'linear-gradient(135deg, #030712 0%, #0f172a 60%, #1a0a2e 100%)' : 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 60%, #f5f3ff 100%)' }}
    >
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.7 }} />

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 rounded-full orb pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,113,246,0.3), transparent 70%)', animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full orb pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.25), transparent 70%)', animationDelay: '3s' }} />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full orb pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.2), transparent 70%)', animationDelay: '6s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left column */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 glass border border-violet-500/30"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>Available for work</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold font-display leading-tight mb-4"
            >
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>Hi, I'm </span>
              <span className="gradient-text">Dhanush S</span>
            </motion.h1>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex items-center gap-2 mb-6 h-12"
            >
              <span className={`text-xl md:text-2xl font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                {typedText}
              </span>
              <span className="terminal-cursor" />
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className={`text-lg leading-relaxed mb-8 max-w-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
            >
              {data.personal.bio}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.a
                href={data.personal.resume}
                style={{textDecoration: "none"}}
                download = "DHANUSH_S_Resume.pdf"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 px-7 py-3"
              >
                <FiDownload />
                <span>Download CV</span>
              </motion.a>
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline flex items-center gap-2 px-7 py-3"
              >
                <FiMail />
                <span>Contact Me</span>
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex items-center gap-4"
            >
              <span className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Find me on</span>
              <div className="h-px w-8 bg-slate-600" />
              {[
                { icon: FiGithub, href: data.personal.github, label: 'GitHub', color: '#fff' },
                { icon: FiLinkedin, href: data.personal.linkedin, label: 'LinkedIn', color: '#0A66C2' },
                { icon: FiMail, href: `mailto:${data.personal.email}`, label: 'Email', color: '#EC4899' },
              ].map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    darkMode ? 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white' : 'bg-black/5 hover:bg-black/10 text-slate-500 hover:text-slate-900'
                  } border border-white/10`}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right column – Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-6 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #6171f6, #8B5CF6, #EC4899, #06B6D4, #6171f6)',
                  opacity: 0.4,
                  filter: 'blur(2px)',
                  borderRadius: '50%',
                }}
              />

              {/* Outer glow ring */}
              <div className="absolute -inset-3 rounded-full opacity-30 animate-pulse"
                style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }} />

              {/* Avatar */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-violet-500/30"
                style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #2d1b69 50%, #0f172a 100%)' }}>
                {/* Abstract avatar placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <img
  src={profileImg}
  alt="Dhanush S"
  className="w-32 h-32 object-cover rounded-3xl mb-2"
/>
                  <div className="text-white font-bold text-lg font-display">Dhanush S</div>
                  <div className="text-violet-300 text-sm">Frontend Dev</div>
                </div>

                {/* Shimmer overlay */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
                    animation: 'shimmer 3s infinite',
                  }} />
              </div>

              {/* Floating badges */}
              {[
                { label: 'React', emoji: '⚛️', pos: '-top-4 left-12', delay: 0 },
                { label: 'JavaScript', emoji: '⚡', pos: '-top-4 right-12', delay: 0.5 },
                { label: 'Java', emoji: '☕', pos: 'top-1/2 -left-16', delay: 1 },
                { label: 'Spring Boot', emoji: '🌱', pos: 'top-1/2 -right-20', delay: 1.5 },
                { label: 'HTML', emoji: '🌐', pos: '-bottom-4 left-12', delay: 2 },
                { label: 'SQL', emoji: '🗄️', pos: '-bottom-4 right-12', delay: 2.5 },
              ].map(({ label, emoji, pos, delay }) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
                  className={`absolute ${pos} glass border border-white/10 px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                    darkMode ? 'text-white' : 'text-slate-800'
                  }`}
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className={`text-xs uppercase tracking-widest ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={darkMode ? 'text-slate-500' : 'text-slate-400'}
          >
            <FiArrowDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
