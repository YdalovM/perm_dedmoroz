import Link from 'next/link'
import Image from 'next/image'

const services = [
  {
    id: 1,
    title: 'Новогодние программы',
    description: 'Дед Мороз и Снегурочка с интерактивной программой, играми и подарками',
    price: 'от 3 000',
    image: '/album/photo7.webp',
  },
  {
    id: 2,
    title: 'Детские дни рождения',
    description: 'Яркий праздник с любимыми персонажами, конкурсами и сюрпризами',
    price: 'от 5 000',
    image: '/album/photo5.webp',
  },
  {
    id: 3,
    title: 'Масленичные гуляния',
    description: 'Народные забавы, хороводы, блины и проводы зимы в русских традициях',
    price: 'от 9 500',
    image: '/album/photo2.webp',
  },
]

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
            Каждая программа создана с любовью и вниманием к деталям.
            Профессиональные костюмы, интересные сценарии, индивидуальный подход.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.id} className="group relative dl-service-card">
              <div className="relative dl-service-card__media">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="z-0 object-cover dl-photo transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="dl-service-card__body">
                <h3 className="font-serif text-xl font-medium tracking-tight text-stone-900">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-500">
                  {service.description}
                </p>
                <div className="dl-service-card__footer">
                  <p className="font-serif text-lg text-[var(--dl-gold-bright)]">
                    {service.price}{' '}
                    <span className="text-xs font-sans font-normal text-stone-500">руб.</span>
                  </p>
                  <Link href="/contacts" className="dl-service-card__cta">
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
          <p className="mt-3 text-sm text-stone-500">Ещё 3 программы в каталоге</p>
        </div>
      </div>
    </section>
  )
}
