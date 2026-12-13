import { Check, Star } from 'lucide-react'

const plans = [
  {
    name: 'Стартовый',
    price: '299',
    period: 'мес',
    description: 'Идеально для знакомства',
    features: [
      '1 сервер на выбор',
      'Скорость до 500 Мбит/с',
      '1 устройство',
      'Базовая поддержка',
      'Протокол V2Ray',
    ],
    popular: false,
    cta: 'Выбрать',
  },
  {
    name: 'Оптимальный',
    price: '599',
    period: 'мес',
    description: 'Лучший выбор для большинства',
    features: [
      '5 серверов на выбор',
      'Скорость до 1 Гбит/с',
      '3 устройства',
      'Приоритетная поддержка',
      'Протокол V2Ray + VMess',
      'Безлимитный трафик',
    ],
    popular: true,
    cta: 'Выбрать',
  },
  {
    name: 'Премиум',
    price: '999',
    period: 'мес',
    description: 'Максимум возможностей',
    features: [
      'Все серверы доступны',
      'Максимальная скорость',
      '10 устройств',
      'Персональная поддержка 24/7',
      'Все протоколы',
      'Безлимитный трафик',
      'Выделенный IP',
    ],
    popular: false,
    cta: 'Выбрать',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold gradient-text mb-4">ТАРИФЫ</span>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-gray-900 mb-4 text-balance">
            Простые и прозрачные цены
          </h2>
          <p className="text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            Выберите тариф, который подходит именно вам. Без скрытых платежей.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative glass-card p-8 rounded-3xl transition-all duration-300 hover:scale-[1.02] ${
                plan.popular ? 'ring-2 ring-primary-500/50 shadow-xl shadow-primary-500/10' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="gradient-bg text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Популярный
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-sm dark:text-gray-400 text-gray-500">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-5xl font-bold dark:text-white text-gray-900">{plan.price}</span>
                <span className="text-lg dark:text-gray-400 text-gray-500 ml-1">₽/{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary-400" />
                    </div>
                    <span className="text-sm dark:text-gray-300 text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-3.5 rounded-2xl font-semibold transition-all hover:scale-105 active:scale-95 ${
                  plan.popular 
                    ? 'gradient-bg text-white shadow-lg shadow-primary-500/25' 
                    : 'glass-button dark:text-white text-gray-700'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
