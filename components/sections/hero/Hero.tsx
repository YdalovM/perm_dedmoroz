import Link from 'next/link'
import Image from 'next/image'
import { siteContent } from '@/content/site'

const { shortName, contact, cta } = siteContent

export default function Hero() {
  return (
    <section className="hero-atmosphere relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container relative z-[1]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold text-[var(--dl-gold)] dl-text-neon-gold mb-4 tracking-wide uppercase">
              ❄ Аниматоры в Перми ❄
            </p>

            <h2 className="font-serif text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] mb-6 text-balance text-stone-900">
              Создаём{' '}
              <span className="text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">Волшебство</span>{' '}
              <span className="text-stone-700">на вашем празднике</span>
            </h2>

            <p className="text-lg text-stone-500 leading-relaxed mb-8 max-w-xl text-pretty">
              {shortName} — профессиональные аниматоры с 11-летним опытом.
              Дед Мороз и Снегурочка, детские дни рождения, корпоративы и
              тематические программы.
            </p>

            <div className="flex items-center gap-8 mb-10">
              <div>
                <p className="text-3xl font-serif font-medium text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">1000+</p>
                <p className="text-sm text-stone-500">праздников</p>
              </div>
              <div className="w-px h-12 bg-[var(--dl-border)]" />
              <div>
                <p className="text-3xl font-serif font-medium text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">11</p>
                <p className="text-sm text-stone-500">лет опыта</p>
              </div>
              <div className="w-px h-12 bg-[var(--dl-border)]" />
              <div>
                <p className="text-3xl font-serif font-medium text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">5.0</p>
                <p className="text-sm text-stone-500">рейтинг</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="btn btn-primary">
                Выбрать программу
              </Link>
              <a href={`tel:${contact.phoneTel}`} className="btn btn-outline">
                Позвонить
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--dl-border)] dl-shadow-neon-gold ring-1 ring-[var(--dl-gold)]/22">
                <Image
                  src="/album/photo7.webp"
                  alt={`Дед Мороз и Снегурочка - ${shortName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover dl-photo"
                  priority
                  loading="eager"
                />
              </div>

              <div
                className="absolute -bottom-6 -left-6 max-w-[220px] rounded-xl border border-[var(--dl-gold)]/60 bg-[var(--dl-elevated)]/95 p-5 dl-shadow-neon-gold-sm backdrop-blur-sm"
                style={{ boxShadow: '0 8px 28px rgba(0,0,0,0.38)' }}
              >
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[var(--dl-gold)] dl-icon-neon-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-stone-600 leading-snug">
                  «Лучший праздник для наших детей!»
                </p>
                <p className="text-xs text-stone-400 mt-2">— Анна П.</p>
              </div>

              <div className="absolute -top-4 -right-4 -z-10 h-24 w-24 rounded-full border-2 border-[var(--dl-gold)]/38" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
