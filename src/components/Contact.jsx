import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi'
import data from '../data/portfolio.json'
import emailjs from "@emailjs/browser";

const contactInfo = [
  { icon: FiMail, label: 'Email', value: data.personal.email, href: `mailto:${data.personal.email}`, color: '#EC4899' },
  { icon: FiMapPin, label: 'Location', value: data.personal.location, href: '#', color: '#06B6D4' },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/dhanushs', href: data.personal.github, color: '#f0f6fc' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/dhanushs', href: data.personal.linkedin, color: '#0A66C2' },
]

export default function Contact({ darkMode }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("sending");

  try {
    await emailjs.send(
      "service_x3k0fih",
      "template_51ab36e",
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      "HcCdKSwqPfi3Ydqr3"
    );

    setStatus("sent");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setStatus("idle"), 4000);
  } catch (error) {
    console.error(error);
    setStatus("error");
  }
};

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 relative overflow-hidden ${darkMode ? 'bg-dark-800' : 'bg-slate-50'}`}
    >
      {/* Decorative orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #EC4899, transparent)' }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #6171f6, transparent)' }} />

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
            Get In Touch
          </span>
          <h2 className="section-title gradient-text">Contact Me</h2>
          <p className={`section-subtitle ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Have a project in mind or want to discuss opportunities? I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">

          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className={`rounded-2xl p-8 ${darkMode ? 'bg-white/3 border border-white/5' : 'bg-white shadow-lg border border-slate-100'}`}>
              <h3 className={`text-xl font-bold font-display mb-2 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Let's Work Together
              </h3>
              <p className={`text-sm leading-relaxed mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                I'm currently open to frontend developer roles, internships, and freelance projects. Drop me a message and I'll respond within 24 hours!
              </p>

              <div className="space-y-5">
                {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                  <motion.a
                    style={{textDecoration: "none"}}
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${color}18` }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <div className={`text-xs uppercase tracking-wider mb-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{label}</div>
                      <div className={`text-sm font-medium group-hover:text-violet-400 transition-colors ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className={`rounded-2xl p-6 ${darkMode ? 'bg-green-400/5 border border-green-400/15' : 'bg-green-50 border border-green-200'}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <span className="font-semibold text-green-400 text-sm">Available for hire</span>
              </div>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Actively seeking frontend developer roles. Open to full-time, internship, and freelance opportunities.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className={`rounded-2xl p-8 ${darkMode ? 'bg-white/3 border border-white/5' : 'bg-white shadow-lg border border-slate-100'}`}>
              {status === 'sent' ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ background: 'linear-gradient(135deg, #10B981, #06B6D4)' }}>
                    <FiCheck size={36} className="text-white" />
                  </div>
                  <h3 className={`text-2xl font-bold font-display mb-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Message Sent! 🎉
                  </h3>
                  <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                    Thanks for reaching out! I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className={`block text-xs font-medium mb-2 uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Your Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="form-input"
                        style={darkMode ? {} : { background: '#f8fafc', color: '#0f172a', borderColor: '#e2e8f0' }}
                      />
                    </div>
                    <div>
                      <label className={`block text-xs font-medium mb-2 uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="form-input"
                        style={darkMode ? {} : { background: '#f8fafc', color: '#0f172a', borderColor: '#e2e8f0' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-2 uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Job Opportunity / Project Collaboration"
                      className="form-input"
                      style={darkMode ? {} : { background: '#f8fafc', color: '#0f172a', borderColor: '#e2e8f0' }}
                    />
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-2 uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell me about your project or opportunity..."
                      className="form-input resize-none"
                      style={darkMode ? {} : { background: '#f8fafc', color: '#0f172a', borderColor: '#e2e8f0' }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-primary py-4 flex items-center justify-center gap-3 text-base"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <FiSend size={18} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
