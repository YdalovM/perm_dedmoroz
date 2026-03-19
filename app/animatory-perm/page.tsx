import { Metadata } from 'next'
import Link from 'next/link'
import { PageLayout } from '@/components/layout'
import { Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Аниматоры в Перми - Заказать детский праздник',
  description:
    'Профессиональные аниматоры в Перми. Организуем детские праздники, дни рождения. Дед Мороз и Снегурочка. Звоните: 89058620690',
  keywords: ['аниматоры Пермь', 'детские праздники Пермь', 'аниматор на дом Пермь'],
}

const features = [
  {
    title: 'Профессиональные аниматоры',
    description: 'Опытные артисты с педагогическим образованием. Работаем в Перми 11 лет.',
  },
  {
    title: 'Разнообразные программы',
    description: 'Дед Мороз, Снегурочка, тематические программы для любого возраста.',
  },
  {
    title: 'Выезд по всей Перми',
    description: 'Работаем во всех районах города и Пермского края.',
  },
  {
    title: 'Доступные цены',
    description: 'Честные цены без скрытых доплат. Скидки при заказе нескольких программ.',
  },
]

const districts = [
  'Ленинский район',
  'Свердловский район',
  'Дзержинский район',
  'Мотовилихинский район',
  'Индустриальный район',
  'Орджоникидзевский район',
  'Кировский район',
]

export default function AnimatoryPermPage() {
  return (
    <PageLayout>
      <section className="section-lg pt-32">
        <div className="container">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-medium text-[var(--color-primary)] mb-4 tracking-wide uppercase">
              Аниматоры в Перми
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
              Дуэт Снигиревых — профессиональные аниматоры
            </h1>
            <p className="text-lg text-[var(--color-muted)]">
              Создаем незабываемые праздники для детей и взрослых уже 11 лет
            </p>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-6 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)] flex items-center justify-center mb-4">
                  <svg
                    className="w-5 h-5 text-[var(--color-primary)]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-medium text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--color-muted)]">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Districts */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 mb-16">
            <h2 className="font-serif text-2xl font-medium mb-6 text-center">
              Районы Перми, где мы работаем
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {districts.map((district, index) => (
                <div
                  key={index}
                  className="text-center py-3 px-4 bg-[var(--color-secondary)] rounded-lg text-sm"
                >
                  {district}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link href="/contacts" className="btn btn-primary">
              Заказать аниматора
            </Link>
          </div>
        </div>
      </section>

      <Contacts />
    </PageLayout>
  )
}
