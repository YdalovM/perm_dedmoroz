import Link from 'next/link'
import Image from 'next/image'
import { aboutContent } from '@/content/about'
import { allServices, featuredServices, getServiceOrderHref } from '@/content/services'

export default function Services() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-gold">
      <div className="container">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)] dl-text-neon-gold">
            Наши программы
          </p>
          <h2 className="mb-6 font-serif text-3xl font-medium text-stone-900 sm:text-4xl lg:text-5xl">
            Выберите своё волшебство
          </h2>
          <p className="text-pretty text-lg text-stone-500">
            {aboutContent.programsLine}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article key={service.id} className="group relative dl-service-card">
              {service.href ? (
                <Link
                  href={service.href}
                  className="relative block dl-service-card__media focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dl-gold)]/35"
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
                <div className="relative dl-service-card__media">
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

        <div className="mt-12 text-center">
          <Link href="/services" className="btn btn-outline">
            Смотреть все программы
          </Link>
          <p className="mt-3 text-sm text-stone-500">Ещё {allServices.length - featuredServices.length} программы в каталоге</p>
        </div>
      </div>
    </section>
  )
}
