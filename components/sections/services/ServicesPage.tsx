import Link from 'next/link'
import Image from 'next/image'
import { allServices, getServiceOrderHref } from '@/content/services'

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
    title: 'Опыт 11 лет',
    description: 'Более 1000 проведенных праздников',
  },
]

export default function ServicesPage() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-gold">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-sm font-medium text-[var(--color-primary)] dl-text-neon-gold mb-4 tracking-wide uppercase">
            Каталог программ
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
            Наши программы
          </h1>
          <p className="text-lg text-[var(--color-muted)] text-pretty">
            Выберите программу для дома, сада, школы, корпоратива или улицы.
            Семейный дуэт Снигиревых - 11 лет, тысячи выездов.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {allServices.map((service) => (
            <article key={service.id} className="group relative dl-service-card">
              {service.href ? (
                <Link
                  href={service.href}
                  className="relative block dl-service-card__media bg-[var(--color-secondary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dl-gold)]/35"
                  aria-label={`${service.title}: открыть страницу программы`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="z-0 object-cover dl-photo transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
                  />
                </Link>
              ) : (
                <div className="relative dl-service-card__media bg-[var(--color-secondary)]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="z-0 object-cover dl-photo transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={service.imagePosition ? { objectPosition: service.imagePosition } : undefined}
                  />
                </div>
              )}
              <div className="dl-service-card__body">
                <h3 className="font-serif text-xl font-medium tracking-tight text-stone-900">
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="transition-colors hover:text-[var(--dl-gold-bright)]"
                    >
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {service.catalogSubtitle}
                </p>
                <div className="dl-service-card__footer items-start">
                  <p className="font-serif text-lg text-[var(--dl-gold-bright)]">
                    {service.price}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="rounded-full border border-[var(--dl-border)] px-4 py-2 text-sm text-stone-700 transition-colors hover:border-[var(--dl-gold)]/50 hover:text-[var(--dl-gold-bright)]"
                    >
                      Узнать о программе
                    </Link>
                  ) : null}
                  <Link href={getServiceOrderHref(service)} className="dl-service-card__cta">
                    Заказать
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Features - компактные строки: иконка + текст, без высокой шапки */}
        <div>
          <h2 className="mb-6 text-center font-serif text-xl font-medium text-stone-900 sm:text-2xl">
            Почему выбирают нас
          </h2>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {features.map((feature, index) => (
              <article
                key={index}
                className="group relative dl-service-card dl-service-card--horizontal"
              >
                <div className="dl-service-card__inline-icon" aria-hidden>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="font-serif text-sm font-semibold leading-snug text-stone-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[var(--color-muted)]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
