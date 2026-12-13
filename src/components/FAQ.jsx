import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Что такое VeilVPN?',
    answer: 'VeilVPN — это сервис виртуальной частной сети на базе протокола V2Ray. Мы предоставляем выделенные серверы для безопасного и быстрого доступа к интернету без ограничений.',
  },
  {
    question: 'Какое приложение нужно установить?',
    answer: 'Для работы с VeilVPN необходимо установить приложение v2rayTun. Оно доступно бесплатно в App Store для iOS и Google Play для Android.',
  },
  {
    question: 'Как подключить сервер после покупки?',
    answer: 'После оплаты вы получите ссылку на подключение в личном кабинете. Просто скопируйте её и вставьте в приложение v2rayTun — подключение произойдёт автоматически.',
  },
  {
    question: 'Какая скорость соединения?',
    answer: 'Скорость зависит от выбранного тарифа и локации сервера. На тарифе «Премиум» вы получите максимальную скорость до 1 Гбит/с без ограничений по трафику.',
  },
  {
    question: 'Храните ли вы логи?',
    answer: 'Нет. Мы придерживаемся строгой политики нулевых логов. Мы не записываем и не отслеживаем вашу интернет-активность, историю подключений или личные данные.',
  },
  {
    question: 'Могу ли я вернуть деньги?',
    answer: 'Да, мы предоставляем гарантию возврата в течение 7 дней с момента покупки, если сервис вам не подошёл.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="section-padding relative">
      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold gradient-text mb-4">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-gray-900 mb-4 text-balance">
            Частые вопросы
          </h2>
          <p className="text-lg dark:text-gray-400 text-gray-600">
            Ответы на самые популярные вопросы о VeilVPN
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold dark:text-white text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 flex-shrink-0 dark:text-gray-400 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48 pb-6' : 'max-h-0'
                }`}
              >
                <p className="px-6 dark:text-gray-400 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
