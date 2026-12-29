import Link from 'next/link'
import Image from 'next/image'
import { aboutContent } from '@/content/about'
import { siteContent } from '@/content/site'

const { contact } = siteContent

export default function Hero() {
  return (
    <section className="hero-atmosphere relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container relative z-[1]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-semibold text-[var(--dl-gold)] dl-text-neon-gold mb-4 tracking-wide uppercase">
              {aboutContent.agency}
            </p>

            <h1 className="font-serif text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] mb-6 text-balance text-stone-900">
              {aboutContent.duo}
            </h1>

            <p className="text-lg text-stone-500 leading-relaxed mb-8 max-w-xl text-pretty">
              {aboutContent.heroLine}
            </p>

            <div className="flex items-center gap-8 mb-10">
              <div>
                <p className="text-3xl font-serif font-medium text-[var(--dl-gold-bright)] dl-text-neon-gold-bright">1000+</p>
                <p className="text-sm text-stone-500">выездов</p>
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

          <div className="order-1 pt-24 pr-14 lg:order-2 lg:pt-28 lg:pr-0">
            <div className="relative">
              <svg
                className="pointer-events-none absolute top-0 right-0 -z-10 h-40 w-40 translate-x-[calc(50%-8px)] -translate-y-[calc(50%-8px)] text-[var(--dl-gold-bright)] opacity-90 lg:right-[-4.25rem] lg:h-52 lg:w-52 lg:translate-x-0 xl:right-[calc(-6.5rem+8px)]"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden
              >
                <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M32 6v52M10.4 18.5l43.2 27M10.4 45.5l43.2-27" />
                  <path d="M32 14.5 27.5 10M32 14.5 36.5 10M32 49.5 27.5 54M32 49.5 36.5 54" />
                  <path d="M16.8 22.2 11.2 21.4M16.8 22.2 15.2 16.8M47.2 41.8 52.8 42.6M47.2 41.8 48.8 47.2" />
                  <path d="M16.8 41.8 11.2 42.6M16.8 41.8 15.2 47.2M47.2 22.2 52.8 21.4M47.2 22.2 48.8 16.8" />
                  <path d="M32 22.5 28.8 19.2M32 22.5 35.2 19.2M32 41.5 28.8 44.8M32 41.5 35.2 44.8" />
                  <path d="M23.6 27.4 19.6 26.2M23.6 27.4 22.2 23.4M40.4 36.6 44.4 37.8M40.4 36.6 41.8 40.6" />
                  <path d="M23.6 36.6 19.6 37.8M23.6 36.6 22.2 40.6M40.4 27.4 44.4 26.2M40.4 27.4 41.8 23.4" />
                </g>
              </svg>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--dl-border)] dl-shadow-neon-gold ring-1 ring-[var(--dl-gold)]/22">
                <Image
                  src="/album/photo21.webp"
                  alt={`Дед Мороз и Снегурочка - ${aboutContent.duo}`}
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
                <p className="text-xs text-stone-400 mt-2">- Анна П.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
