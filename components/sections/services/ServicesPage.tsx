import Link from 'next/link'
import Image from 'next/image'
import { SERVICES_CARD } from './const'

const features = [
  {
    title: 'Профессиональные костюмы',
    description: 'Сшиты на заказ и регулярно обновляются',
  },
  {
    title: 'Гибкие программы',
    description: 'Адаптируем под возраст и пожелания',
  },
  {
    title: '11 лет опыта',
    description: 'Более 1000 проведенных праздников',
  },
]

export default function ServicesPage() {
  return (
    <section className="section-lg bg-stone-50">
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-rose-700 mb-4 tracking-wide uppercase">
            Каталог программ
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-900">
            Наши программы
          </h1>
          <p className="text-lg text-stone-600">
            Выберите идеальную программу для вашего праздника. 
            Каждое представление создано с душой и адаптируется под возраст детей.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {SERVICES_CARD.map((service, index) => (
            <article
              key={index}
              className="group bg-white rounded-xl overflow-hidden border-2 border-stone-300 shadow-md hover:shadow-xl hover:border-stone-400 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-secondary)]">
                <Image
                  src={service.logo_path}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium mb-2 text-stone-900">
                  {service.title}
                </h3>
                <p className="text-sm text-stone-600 mb-4 leading-relaxed">
                  {service.subtitle}
                </p>
                <div className="flex items-center justify-between pt-4 border-t-2 border-stone-200">
                  <p className="text-lg font-medium text-stone-900">
                    {service.price}
                  </p>
                  <Link
                    href="/contacts"
                    className="text-sm font-medium text-rose-700 hover:text-rose-800 hover:underline"
                  >
                    Заказать
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Features */}
        <div className="bg-stone-900 rounded-2xl p-8 sm:p-12">
          <h2 className="font-serif text-2xl font-medium mb-8 text-center text-white">
            Почему выбирают нас
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-medium mb-2 text-white">{feature.title}</h3>
                <p className="text-sm text-stone-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
