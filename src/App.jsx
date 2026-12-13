import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Download from './components/Download'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [authModal, setAuthModal] = useState(null) // 'login' | 'register' | null

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleTheme = () => setDarkMode(!darkMode)

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark bg-[#0a0a0f]' : 'bg-[#f5f5f7]'}`}>
      <Header 
        darkMode={darkMode} 
        toggleTheme={toggleTheme} 
        onLogin={() => setAuthModal('login')}
        onRegister={() => setAuthModal('register')}
      />
      <main>
        <Hero onRegister={() => setAuthModal('register')} />
        <Features />
        <Pricing />
        <Download />
        <FAQ />
      </main>
      <Footer />
      
      {authModal && (
        <AuthModal 
          mode={authModal} 
          onClose={() => setAuthModal(null)}
          onSwitch={() => setAuthModal(authModal === 'login' ? 'register' : 'login')}
        />
      )}
    </div>
  )
}

export default App
