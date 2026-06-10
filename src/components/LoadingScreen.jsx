import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
        style={{ background: '#030712' }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8 } }}
      >
        {/* Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full orb"
          style={{ background: 'radial-gradient(circle, #6171f6, transparent)', animationDelay: '0s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full orb"
          style={{ background: 'radial-gradient(circle, #EC4899, transparent)', animationDelay: '2s' }} />

        {/* Logo */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="relative mb-8"
        >
          <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold text-white relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #6171f6, #8B5CF6, #EC4899)' }}>
            DS
            <div className="absolute inset-0 opacity-30"
              style={{ background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)', animation: 'shimmer 2s infinite' }} />
          </div>
        </motion.div>

        {/* Spinner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="relative mb-6"
        >
          <div className="loader-ring" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full" style={{ background: '#8B5CF6', animation: 'pulse 1s ease infinite' }} />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold gradient-text font-display mb-2">Dhanush S</h2>
          <p className="text-slate-400 text-sm tracking-widest uppercase">Java Full Stack Developer</p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          className="absolute bottom-16 w-48 h-0.5 rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.1)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #6171f6, #8B5CF6, #EC4899)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
