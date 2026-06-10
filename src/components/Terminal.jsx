import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import data from '../data/portfolio.json'

const COMMANDS = {
  help: () => `
╔══════════════════════════════════════╗
║         Available Commands           ║
╠══════════════════════════════════════╣
║  about      → About Dhanush S        ║
║  skills     → Technical skills list  ║
║  projects   → View all projects      ║
║  education  → Academic background    ║
║  contact    → Contact information    ║
║  clear      → Clear terminal         ║
║  help       → Show this help menu    ║
╚══════════════════════════════════════╝
`,
  about: () => `
👨‍💻 DHANUSH S — Java Full Stack Developer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📍 Location   : Tamil Nadu, India
🎓 Education  : B.E. Computer Science & Engineering
💼 Status     : Actively seeking Java Full Stack Developer roles
☕ Passion : Building scalable, efficient, and user-centric web applications

"I believe great software combines powerful backend logic
with seamless user experiences to solve real-world problems."
`,
  skills: () => `
⚙️  TECHNICAL SKILLS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.skills.map(s => `  ${s.name.padEnd(18)} [${'█'.repeat(Math.round(s.level / 10))}${'░'.repeat(10 - Math.round(s.level / 10))}] ${s.level}%`).join('\n')}
`,
  projects: () => `
🚀 FEATURED PROJECTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.projects.map((p, i) => `  ${i + 1}. ${p.title}
     ↳ ${p.technologies.join(' · ')}
     ↳ ${p.description.slice(0, 60)}...`).join('\n\n')}
`,
  education: () => `
🎓 EDUCATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ${data.education[0].degree}
  Institution : ${data.education[0].institution}
  Period      : ${data.education[0].period}
  Grade       : ${data.education[0].grade}
  
  Relevant Coursework:
  ${data.education[0].description}
`,
  contact: () => `
📬 CONTACT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  📧 Email    : ${data.personal.email}
  💼 LinkedIn : ${data.personal.linkedin}
  🐙 GitHub   : ${data.personal.github}
  📍 Location : ${data.personal.location}
  
  ✉️  Feel free to reach out — I respond within 24h!
`,
}

const WELCOME = `
██████╗ ███████╗
██╔══██╗██╔════╝
██║  ██║███████╗
██║  ██║╚════██║
██████╔╝███████║
╚═════╝ ╚══════╝

Welcome to Dhanush's Interactive Terminal v1.0.0
Type 'help' to see all available commands.
─────────────────────────────────────────────────
`

export default function Terminal({ darkMode }) {
  const [history, setHistory] = useState([{ type: 'output', text: WELCOME }])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIdx, setHistIdx] = useState(-1)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [history])

  const runCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    const newHistory = [...history, { type: 'input', text: cmd }]

    if (trimmed === 'clear') {
      setHistory([{ type: 'output', text: WELCOME }])
      setCmdHistory(h => [cmd, ...h])
      setInput('')
      setHistIdx(-1)
      return
    }

    const fn = COMMANDS[trimmed]
    if (fn) {
      newHistory.push({ type: 'output', text: fn() })
    } else {
      newHistory.push({
        type: 'error',
        text: `  ❌ Command not found: '${trimmed}'\n  Type 'help' for available commands.`,
      })
    }

    setHistory(newHistory)
    setCmdHistory(h => [cmd, ...h])
    setInput('')
    setHistIdx(-1)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const newIdx = Math.min(histIdx + 1, cmdHistory.length - 1)
      setHistIdx(newIdx)
      setInput(cmdHistory[newIdx] || '')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const newIdx = Math.max(histIdx - 1, -1)
      setHistIdx(newIdx)
      setInput(newIdx === -1 ? '' : cmdHistory[newIdx])
    }
  }

  return (
    <section
      id="terminal"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-800' : 'bg-slate-50'}`}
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
            Interactive
          </span>
          <h2 className="section-title" style={{
            background: 'linear-gradient(135deg, #10B981, #06B6D4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Developer Terminal
          </h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Type commands to explore my portfolio interactively. Try <code className="text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded text-sm">help</code> to get started.
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="terminal-container max-w-4xl mx-auto shadow-2xl"
          style={{ boxShadow: '0 0 60px rgba(16,185,129,0.15), 0 25px 50px rgba(0,0,0,0.5)' }}
        >
          {/* Title bar */}
          <div className="terminal-header">
            <div className="terminal-dot" style={{ background: '#FF5F57' }} />
            <div className="terminal-dot" style={{ background: '#FFBD2E' }} />
            <div className="terminal-dot" style={{ background: '#28CA41' }} />
            <span className="ml-3 text-slate-400 text-sm font-mono">dhanush@portfolio:~</span>
            <span className="ml-auto text-slate-600 text-xs">bash</span>
          </div>

          {/* Body */}
          <div
            ref={bodyRef}
            className="terminal-body"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((entry, i) => (
              <div key={i} className="mb-1">
                {entry.type === 'input' ? (
                  <div className="flex items-start gap-1">
                    <span className="terminal-prompt select-none">➜</span>
                    <span className="text-green-400 font-mono text-sm">~ </span>
                    <span className="text-white font-mono text-sm">{entry.text}</span>
                  </div>
                ) : (
                  <pre
                    className={`terminal-output whitespace-pre-wrap font-mono text-sm leading-relaxed ${
                      entry.type === 'error' ? 'text-red-400' : 'text-slate-300'
                    }`}
                  >
                    {entry.text}
                  </pre>
                )}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-1 mt-2">
              <span className="terminal-prompt select-none">➜</span>
              <span className="text-green-400 font-mono text-sm">~ </span>
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                className="terminal-input"
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal input"
                placeholder=""
              />
              <span className="terminal-cursor" />
            </div>
          </div>
        </motion.div>

        {/* Quick commands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mt-6"
        >
          {Object.keys(COMMANDS).map(cmd => (
            <button
              key={cmd}
              onClick={() => runCommand(cmd)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono font-medium border transition-all duration-200 hover:scale-105 ${
                darkMode
                  ? 'bg-green-400/5 border-green-400/20 text-green-400 hover:bg-green-400/15'
                  : 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100'
              }`}
            >
              $ {cmd}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
