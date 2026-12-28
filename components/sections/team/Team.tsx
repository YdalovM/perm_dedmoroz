import Image from 'next/image'
import { MaxWriteButton } from '@/components/ui'
import { aboutContent } from '@/content/about'
import { siteContent } from '@/content/site'

const { contact, cta } = siteContent

const stats = [
  { number: '1000+', label: 'Выездов' },
  { number: '5.0', label: 'Рейтинг' },
  { number: '11', label: 'Лет опыта' },
  { number: '200+', label: 'Гостей на улице' },
]

const team = [
  {
    name: 'Павел Снигирев',
    role: 'Ведущий аниматор, Дед Мороз',
    description: '11 лет опыта в событийной сфере. Специализируется на новогодних программах и корпоративных мероприятиях.',
    initials: 'ПС',
  },
  {
    name: 'Юлия Снигирева',
    role: 'Ведущий аниматор, Снегурочка',
    description: 'Педагог по образованию. Создает теплую атмосферу и находит общий язык с самыми застенчивыми детьми.',
    initials: 'ЮС',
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
            {aboutContent.duo}
          </h1>
          <p className="text-pretty text-lg text-stone-500">{aboutContent.tagline}</p>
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
            <div className="max-w-prose space-y-4 text-pretty text-stone-500">
              {aboutContent.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{aboutContent.vocation}</p>
              <p>{aboutContent.effects}</p>
              <p>{aboutContent.coverage}</p>
              <p>{aboutContent.mission}</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden dl-media-frame">
            <Image
              src="/album/photo4.webp"
              alt={aboutContent.duo}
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
            <h2 className="font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
              {aboutContent.lovesTitle}
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:gap-8">
            {aboutContent.loves.map((feature) => (
              <div
                key={feature.text}
                className="dl-glass-card-gold flex h-full items-start gap-3 p-4 sm:p-5"
              >
                <span className="shrink-0 text-lg" aria-hidden>
                  {feature.emoji}
                </span>
                <p className="min-w-0 flex-1 text-sm leading-snug text-stone-500 sm:text-base">
                  {feature.text}
                </p>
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

        {/* CTA - та же подложка, что у галереи / формы */}
        <div className="dl-form-panel dl-gallery-shell min-w-0 rounded-2xl p-6 text-center transition-[border-color,box-shadow] duration-300 sm:p-8 md:p-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">Связь</p>
          <h2 className="mb-4 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
            Готовы создать незабываемый праздник?
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-pretty text-stone-500">
            {aboutContent.phoneNote}{' '}
            <a href={`tel:${contact.phoneTel}`} className="text-[var(--dl-gold-bright)] hover:underline">
              {contact.phoneDisplay}
            </a>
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
            <MaxWriteButton />
          </div>
        </div>
      </div>
    </section>
  )
}
