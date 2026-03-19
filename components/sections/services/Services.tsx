import Link from 'next/link'
import Image from 'next/image'

const services = [
  {
    id: 1,
    title: 'Новогодние программы',
    description: 'Дед Мороз и Снегурочка с интерактивной программой, играми и подарками',
    price: 'от 3 000',
    image: '/album/photo7.jpg',
  },
  {
    id: 2,
    title: 'Детские дни рождения',
    description: 'Яркий праздник с любимыми персонажами, конкурсами и сюрпризами',
    price: 'от 5 000',
    image: '/album/photo5.jpg',
  },
  {
    id: 3,
    title: 'Масленичные гуляния',
    description: 'Народные забавы, хороводы, блины и проводы зимы в русских традициях',
    price: 'от 9 500',
    image: '/album/photo2.jpg',
  },
]

export default function Services() {
  return (
    <section className="section-lg bg-white">
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-[var(--color-primary)] mb-4 tracking-wide uppercase">
            Наши программы
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
            Выберите своё волшебство
          </h2>
          <p className="text-lg text-[var(--color-muted)]">
            Каждая программа создана с любовью и вниманием к деталям.
            Профессиональные костюмы, интересные сценарии, индивидуальный подход.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <article
              key={service.id}
              className="group bg-[var(--color-background)] rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-lg font-medium">
                    {service.price} <span className="text-sm text-[var(--color-muted)]">руб.</span>
                  </p>
                  <Link
                    href="/contacts"
                    className="text-sm font-medium text-[var(--color-primary)] hover:underline"
                  >
                    Заказать
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="btn btn-outline"
          >
            Смотреть все программы
          </Link>
          <p className="text-sm text-[var(--color-muted)] mt-3">
            Ещё 3 программы в каталоге
          </p>
        </div>
      </div>
    </section>
  )
}
