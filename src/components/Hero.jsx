import { ArrowRight, Zap, Globe, Lock } from 'lucide-react'

export default function Hero({ onRegister }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8 animate-fade-in">
          <Zap className="w-4 h-4 text-primary-400" />
          <span className="text-sm font-medium dark:text-gray-300 text-gray-600">На базе V2Ray — максимальная скорость</span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold dark:text-white text-gray-900 mb-6 animate-slide-up text-balance">
          Интернет без
          <br />
          <span className="gradient-text">границ</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl dark:text-gray-400 text-gray-600 max-w-2xl mx-auto mb-10 animate-slide-up text-balance" style={{ animationDelay: '0.2s' }}>
          VeilVPN — ваш невидимый щифр в цифровом мире. 
          Молниеносная скорость, военная шифровка и доступ к любому контенту.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <button 
            onClick={onRegister}
            className="gradient-bg text-white font-semibold px-8 py-4 rounded-2xl flex items-center gap-2 hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/25"
          >
            Попробовать бесплатно
            <ArrowRight className="w-5 h-5" />
          </button>
          <a 
            href="#features"
            className="glass-button dark:text-white text-gray-700 flex items-center gap-2"
          >
            Узнать больше
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span className="text-3xl font-bold dark:text-white text-gray-900">1 Гбит/с</span>
            </div>
            <p className="text-sm dark:text-gray-400 text-gray-500">Скорость соединения</p>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Globe className="w-5 h-5 text-primary-400" />
              <span className="text-3xl font-bold dark:text-white text-gray-900">30+</span>
            </div>
            <p className="text-sm dark:text-gray-400 text-gray-500">Серверов по миру</p>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-green-400" />
              <span className="text-3xl font-bold dark:text-white text-gray-900">256-bit</span>
            </div>
            <p className="text-sm dark:text-gray-400 text-gray-500">AES шифрование</p>
          </div>
        </div>
      </div>
    </section>
  )
}
