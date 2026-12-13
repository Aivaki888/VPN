import { Smartphone, Monitor, QrCode } from 'lucide-react'

export default function Download() {
  return (
    <section id="download" className="section-padding relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/3 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold gradient-text mb-4">СКАЧАТЬ</span>
          <h2 className="text-4xl md:text-5xl font-bold dark:text-white text-gray-900 mb-4 text-balance">
            Начните за 30 секунд
          </h2>
          <p className="text-lg dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
            Скачайте приложение, подключите сервер и наслаждайтесь свободным интернетом
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass-card p-8 rounded-3xl text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-400/20 to-blue-400/20 flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-primary-400" />
            </div>
            <div className="text-sm font-bold gradient-text mb-2">Шаг 1</div>
            <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-3">Скачайте приложение</h3>
            <p className="dark:text-gray-400 text-gray-600 text-sm">
              Установите v2rayTun из App Store или Google Play на ваше устройство
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-400/20 to-pink-400/20 flex items-center justify-center">
              <QrCode className="w-8 h-8 text-purple-400" />
            </div>
            <div className="text-sm font-bold gradient-text mb-2">Шаг 2</div>
            <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-3">Подключите сервер</h3>
            <p className="dark:text-gray-400 text-gray-600 text-sm">
              Скопируйте ссылку на сервер из личного кабинета и вставьте в приложение
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-400/20 to-emerald-400/20 flex items-center justify-center">
              <Monitor className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-sm font-bold gradient-text mb-2">Шаг 3</div>
            <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-3">Пользуйтесь!</h3>
            <p className="dark:text-gray-400 text-gray-600 text-sm">
              Нажмите «Подключить» и наслаждайтесь быстрым и безопасным интернетом
            </p>
          </div>
        </div>

        {/* Download buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#" 
            className="glass-button flex items-center gap-3 px-8 py-4 dark:text-white text-gray-700"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.38-2.35 1.05-3.11z"/>
            </svg>
            <div className="text-left">
              <div className="text-xs opacity-70">Скачать в</div>
              <div className="text-base font-semibold">App Store</div>
            </div>
          </a>
          <a 
            href="#" 
            className="glass-button flex items-center gap-3 px-8 py-4 dark:text-white text-gray-700"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
            </svg>
            <div className="text-left">
              <div className="text-xs opacity-70">Скачать в</div>
              <div className="text-base font-semibold">Google Play</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
