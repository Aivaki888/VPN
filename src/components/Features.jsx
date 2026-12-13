import { Shield, Zap, Globe, Eye, Server, Clock } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Молниеносная скорость',
    description: 'Протокол V2Ray обеспечивает максимальную пропускную способность без потерь.',
    color: 'text-yellow-400',
    gradient: 'from-yellow-400/20 to-orange-400/20',
  },
  {
    icon: Shield,
    title: 'Военная защита',
    description: '256-битное AES шифрование. Ваши данные недоступны никому.',
    color: 'text-primary-400',
    gradient: 'from-primary-400/20 to-blue-400/20',
  },
  {
    icon: Eye,
    title: 'Полная анонимность',
    description: 'Нулевые логи. Мы не храним и не отслеживаем вашу активность.',
    color: 'text-purple-400',
    gradient: 'from-purple-400/20 to-pink-400/20',
  },
  {
    icon: Globe,
    title: 'Серверы по всему миру',
    description: '30+ локаций. Доступ к любому контенту из любой точки мира.',
    color: 'text-green-400',
    gradient: 'from-green-400/20 to-emerald-400/20',
  },
  {
    icon: Server,
    title: 'Персональный сервер',
    description: 'Выделенный V2Ray сервер только для вас. Никаких очередей.',
    color: 'text-cyan-400',
    gradient: 'from-cyan-400/20 to-teal-400/20',
  },
  {
    icon: Clock,
    title: 'Подключение за 3 секунды',
    description: 'Одно нажатие — и вы защищены. Никаких сложных настроек.',
    color: 'text-rose-400',
    gradient: 'from-rose-400/20 to-red-400/20',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold gradient-text mb-4">ВОЗМОЖНОСТИ</span>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-gray-900 mb-4 text-balance">
            Почему выбирают VeilVPN
          </h2>
          <p className="text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            Передовые технологии для вашей безопасности и комфорта
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glass-card p-8 rounded-3xl group hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="dark:text-gray-400 text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
