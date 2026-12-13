import { useState } from 'react'
import { Shield, Sun, Moon, Menu, X } from 'lucide-react'

export default function Header({ darkMode, toggleTheme, onLogin, onRegister }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <nav className="glass-card flex items-center justify-between px-6 py-3 rounded-2xl">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold dark:text-white text-gray-900">
              Veil<span className="gradient-text">VPN</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors">Возможности</a>
            <a href="#pricing" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors">Тарифы</a>
            <a href="#download" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors">Скачать</a>
            <a href="#faq" className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors">FAQ</a>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl glass-button flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-gray-700" />}
            </button>
            <button 
              onClick={onLogin}
              className="text-sm font-medium dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors px-4 py-2"
            >
              Войти
            </button>
            <button 
              onClick={onRegister}
              className="gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition-all hover:scale-105 active:scale-95"
            >
              Начать
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl glass-button flex items-center justify-center"
            >
              {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-gray-700" />}
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-xl glass-button flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 dark:text-white" /> : <Menu className="w-4 h-4 dark:text-white" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 glass-card p-6 rounded-2xl animate-fade-in">
            <div className="flex flex-col gap-4">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium dark:text-gray-300 text-gray-600">Возможности</a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium dark:text-gray-300 text-gray-600">Тарифы</a>
              <a href="#download" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium dark:text-gray-300 text-gray-600">Скачать</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium dark:text-gray-300 text-gray-600">FAQ</a>
              <hr className="dark:border-white/10 border-gray-200" />
              <button onClick={() => { onLogin(); setMobileMenuOpen(false) }} className="text-sm font-medium dark:text-gray-300 text-gray-600 text-left">Войти</button>
              <button onClick={() => { onRegister(); setMobileMenuOpen(false) }} className="gradient-bg text-white text-sm font-semibold px-5 py-2.5 rounded-xl text-center">Начать</button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
