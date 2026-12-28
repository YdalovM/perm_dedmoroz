import Link from 'next/link'
import { MaxWriteButton } from '@/components/ui'
import { siteContent } from '@/content/site'

const { contact } = siteContent

const features = [
  {
    title: 'Дату и время',
    description: 'Подберем удобное время для визита',
  },
  {
    title: 'Программу',
    description: 'Выберем подходящий сценарий',
  },
  {
    title: 'Особые пожелания',
    description: 'Учтем все ваши идеи',
  },
]

export default function Contacts() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-cta text-stone-800">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-medium text-amber-400 dl-text-neon-gold mb-4 tracking-wide uppercase">
              Свяжитесь с нами
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-950">
              Готовы создать праздник?
            </h2>
            <p className="text-lg text-stone-500 leading-relaxed mb-8 max-w-prose text-pretty">
              Оставьте заявку или позвоните, и наш менеджер свяжется с вами, 
              чтобы обсудить детали вашего мероприятия.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-10">
              <p className="text-sm font-medium text-stone-400 uppercase tracking-wide">
                Мы уточним:
              </p>
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[var(--dl-gold-soft)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-amber-400 dl-icon-neon-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">{feature.title}</p>
                    <p className="text-sm text-stone-500">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div className="rounded-lg border border-[var(--dl-border)] bg-[var(--dl-elevated)]/80 p-4 mb-8 dl-shadow-neon-gold-sm">
              <p className="text-sm text-stone-600">
                <span className="font-medium text-amber-400 dl-text-neon-gold">Важно:</span>{' '}
                Количество выездов ограничено, особенно в период с 25 по 31 декабря. 
                Бронируйте заранее!
              </p>
            </div>
          </div>

          {/* Contact Card */}
          <div className="dl-form-panel rounded-2xl border border-[var(--dl-border)] p-8 sm:p-10 text-stone-800 dl-shadow-neon-gold">
            <h3 className="font-serif text-2xl font-medium mb-6">
              Закажите праздник
            </h3>

            {/* Phone */}
            <a
              href={`tel:${contact.phoneTel}`}
              className="mb-4 flex items-center gap-4 rounded-xl bg-[var(--dl-muted)] p-4 transition-colors hover:bg-stone-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--dl-accent)]">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-stone-500">Позвоните нам</p>
                <p className="text-xl font-medium text-stone-900">{contact.phoneDisplay}</p>
              </div>
            </a>

            {/* VK */}
            <a
              href={contact.vkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 flex items-center gap-4 rounded-xl bg-[var(--dl-muted)] p-4 transition-colors hover:bg-stone-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0077FF]">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.712-1.033-1.033-1.49-1.173-1.744-1.173-.356 0-.458.102-.458.593v1.561c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202-2.17-3.014-2.763-5.284-2.763-5.75 0-.254.102-.492.593-.492h1.744c.44 0 .61.203.78.678.847 2.457 2.253 4.608 2.831 4.608.22 0 .322-.102.322-.66V8.318c-.068-1.185-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .373.17.508.271.508.22 0 .407-.135.814-.542 1.253-1.404 2.151-3.574 2.151-3.574.119-.254.322-.492.763-.492h1.744c.525 0 .644.27.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.763.847 1.35 1.557 1.506 2.048.17.492-.085.746-.576.746z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-stone-500">Напишите в ВК</p>
                <p className="font-medium text-stone-900">duetsnigirevs</p>
              </div>
            </a>

            <MaxWriteButton variant="card" />

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--dl-border)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="rounded-md bg-[color-mix(in_srgb,var(--dl-muted)_88%,transparent)] px-4 py-0.5 text-sm text-stone-500 backdrop-blur-sm">
                  или
                </span>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/contacts"
              className="btn btn-primary w-full"
            >
              Оставить заявку
            </Link>

            <p className="text-xs text-center text-stone-500 mt-4">
              Ответим в течение 30 минут
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
