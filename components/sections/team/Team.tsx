import Image from 'next/image'
import { siteContent } from '@/content/site'

const { shortName, contact, cta } = siteContent

const stats = [
  { number: '1000+', label: 'Праздников' },
  { number: '5.0', label: 'Рейтинг' },
  { number: '11', label: 'Лет опыта' },
  { number: '15+', label: 'Программ' },
]

const features = [
  {
    title: 'Авторские программы',
    description: 'Каждая программа разработана с учетом возраста детей и особенностей мероприятия',
  },
  {
    title: 'Профессиональные костюмы',
    description: 'Качественные костюмы от известных производителей, регулярно обновляемые',
  },
  {
    title: 'Живое общение',
    description: 'Импровизируем и адаптируемся под каждую аудиторию',
  },
  {
    title: 'Индивидуальный подход',
    description: 'Учитываем все пожелания, создавая уникальный праздник',
  },
]

const team = [
  {
    name: 'Александр Снигирев',
    role: 'Ведущий аниматор, Дед Мороз',
    description: '11 лет опыта в событийной сфере. Специализируется на новогодних программах и корпоративных мероприятиях.',
    initials: 'АС',
  },
  {
    name: 'Елена Снигирева',
    role: 'Ведущий аниматор, Снегурочка',
    description: 'Педагог по образованию. Создает теплую атмосферу и находит общий язык с самыми застенчивыми детьми.',
    initials: 'ЕС',
  },
]

export default function Team() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-gold">
      <div className="container">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)] dl-text-neon-gold">
            О нас
          </p>
          <h1 className="mb-6 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            {shortName}
          </h1>
          <p className="text-pretty text-lg text-stone-500">
            Профессиональные аниматоры, которые искренне любят свое дело
          </p>
        </div>

        {/* Stats */}
        <div className="mb-20 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="dl-stat-tile-gold px-3 py-6 text-center sm:px-4 sm:py-7">
              <p className="mb-1 font-serif text-2xl font-medium text-stone-900 sm:text-3xl md:text-4xl">
                {stat.number}
              </p>
              <p className="text-sm text-stone-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">Наша история</h2>
            <div className="space-y-4 text-stone-500">
              <p>
                Все началось с простой мечты — дарить детям настоящую радость. В 2014 году мы провели свой первый
                праздник, и с тех пор каждое мероприятие стало для нас особенным.
              </p>
              <p>
                За годы работы мы собрали уникальную коллекцию костюмов, разработали авторские программы и создали
                команду профессионалов, которые искренне любят свое дело.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden dl-media-frame">
            <Image
              src="/album/photo4.webp"
              alt={shortName}
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover dl-photo"
            />
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">Преимущества</p>
            <h2 className="font-serif text-2xl font-medium text-stone-900 sm:text-3xl">Что нас отличает</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="dl-glass-card-gold flex h-full items-start gap-3 p-4 sm:p-5"
              >
                <div
                  className="dl-glass-card-gold__icon-wrap dl-glass-card-gold__icon-wrap--inline shrink-0"
                  aria-hidden
                >
                  <svg
                    className="h-4 w-4 text-amber-500 dl-icon-neon-gold"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-sm font-medium leading-snug text-stone-900 sm:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-snug text-stone-500">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">Команда</p>
            <h2 className="font-serif text-2xl font-medium text-stone-900 sm:text-3xl">Познакомьтесь с нами</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {team.map((member, index) => (
              <div key={index} className="dl-glass-card-gold p-6 sm:p-8">
                <div className="flex items-start gap-5 sm:gap-6">
                  <div className="dl-team-card__avatar" aria-hidden>
                    <span>{member.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="mb-1 font-serif text-xl font-medium text-stone-900">{member.name}</h3>
                    <p className="mb-3 text-sm text-[var(--dl-gold)] dl-text-neon-gold">{member.role}</p>
                    <p className="text-sm leading-relaxed text-stone-500">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA — та же подложка, что у галереи / формы */}
        <div className="dl-form-panel dl-gallery-shell min-w-0 rounded-2xl p-6 text-center transition-[border-color,box-shadow] duration-300 sm:p-8 md:p-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">Связь</p>
          <h2 className="mb-4 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
            Готовы создать незабываемый праздник?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-pretty text-stone-500">
            Свяжитесь с нами любым удобным способом
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={`tel:${contact.phoneTel}`} className="btn btn-primary">
              {contact.phoneDisplay}
            </a>
            <a
              href={contact.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {cta.writeVk}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
