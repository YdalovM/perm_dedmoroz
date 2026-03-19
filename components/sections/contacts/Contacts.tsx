import Link from 'next/link'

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
    <section className="section-lg bg-[var(--color-foreground)] text-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-medium text-[var(--color-accent)] mb-4 tracking-wide uppercase">
              Свяжитесь с нами
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-white">
              Готовы создать праздник?
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Оставьте заявку или позвоните, и наш менеджер свяжется с вами, 
              чтобы обсудить детали вашего мероприятия.
            </p>

            {/* Features */}
            <div className="space-y-4 mb-10">
              <p className="text-sm font-medium text-white/40 uppercase tracking-wide">
                Мы уточним:
              </p>
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[var(--color-accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium">{feature.title}</p>
                    <p className="text-sm text-white/60">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-8">
              <p className="text-sm text-white/80">
                <span className="font-medium text-[var(--color-accent)]">Важно:</span>{' '}
                Количество выездов ограничено, особенно в период с 25 по 31 декабря. 
                Бронируйте заранее!
              </p>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 text-[var(--color-foreground)]">
            <h3 className="font-serif text-2xl font-medium mb-6">
              Закажите праздник
            </h3>

            {/* Phone */}
            <a
              href="tel:+79058620690"
              className="flex items-center gap-4 p-4 rounded-xl bg-[var(--color-secondary)] hover:bg-[var(--color-border)] transition-colors mb-4"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-[var(--color-muted)]">Позвоните нам</p>
                <p className="text-xl font-medium">+7 905 862-06-90</p>
              </div>
            </a>

            {/* VK */}
            <a
              href="https://vk.com/duetsnigirevs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-[var(--color-secondary)] hover:bg-[var(--color-border)] transition-colors mb-6"
            >
              <div className="w-12 h-12 rounded-full bg-[#0077FF] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.523-2.049-1.712-1.033-1.033-1.49-1.173-1.744-1.173-.356 0-.458.102-.458.593v1.561c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202-2.17-3.014-2.763-5.284-2.763-5.75 0-.254.102-.492.593-.492h1.744c.44 0 .61.203.78.678.847 2.457 2.253 4.608 2.831 4.608.22 0 .322-.102.322-.66V8.318c-.068-1.185-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.644v3.473c0 .373.17.508.271.508.22 0 .407-.135.814-.542 1.253-1.404 2.151-3.574 2.151-3.574.119-.254.322-.492.763-.492h1.744c.525 0 .644.27.525.644-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.763.847 1.35 1.557 1.506 2.048.17.492-.085.746-.576.746z"/>
                </svg>
              </div>
              <div>
                <p className="text-sm text-[var(--color-muted)]">Напишите в ВК</p>
                <p className="font-medium">duetsnigirevs</p>
              </div>
            </a>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--color-border)]" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 bg-white text-sm text-[var(--color-muted)]">или</span>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/contacts"
              className="btn btn-primary w-full"
            >
              Оставить заявку
            </Link>

            <p className="text-xs text-center text-[var(--color-muted)] mt-4">
              Ответим в течение 30 минут
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
