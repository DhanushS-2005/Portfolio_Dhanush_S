import { useState, useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import CurrentLearning from './components/CurrentLearning'
import WhyHireMe from './components/WhyHireMe'
import Terminal from './components/Terminal'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.documentElement.className = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      {!loading && (
        <>
          <CustomCursor />
          <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
            <main>
              <Hero darkMode={darkMode} />
              <About darkMode={darkMode} />
              <Skills darkMode={darkMode} />
              <Timeline darkMode={darkMode} />
              <Projects darkMode={darkMode} />
              <CurrentLearning darkMode={darkMode} />
              <WhyHireMe darkMode={darkMode} />
              <Terminal darkMode={darkMode} />
              <Certifications darkMode={darkMode} />
              <Contact darkMode={darkMode} />
            </main>
            <Footer darkMode={darkMode} />
          </div>
        </>
      )}
    </BrowserRouter>
  )
}

export default App
