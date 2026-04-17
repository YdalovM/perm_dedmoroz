import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageLayout } from '@/components/layout'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GoldFadeDivider } from '@/components/ui'
import { birthdayServicePage } from '@/content/service-pages'
import { siteContent } from '@/content/site'
import { buildSocialMetadata } from '@/lib/social-metadata'
import { getSiteUrl } from '@/lib/site'
import { serviceSchema } from '@/lib/structured-data'

const { metadata: seo, hero, overview, includes, advantages, stats, booking, review, path, orderHref } =
  birthdayServicePage

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: `${getSiteUrl()}${path}`,
  },
  ...buildSocialMetadata({ titleSegment: seo.title, description: seo.description, path }),
}

const jsonLd = serviceSchema({
  name: seo.title,
  description: seo.description,
  price: '5000',
})

export default function BirthdayAnimatorsPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Breadcrumbs
          items={[
            { name: 'Главная', path: '/' },
            { name: 'Услуги', path: '/services' },
            { name: seo.title, path },
          ]}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <section className="section-lg section-atmosphere section-atmosphere-gold">
          <div className="container">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-14">
              <div>
                <p className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)] dl-text-neon-gold">
                  {hero.eyebrow}
                </p>
                <h1 className="mb-6 font-serif text-3xl font-medium text-stone-900 sm:text-4xl lg:text-5xl">
                  {hero.title}
                </h1>
                <p className="max-w-2xl text-pretty text-lg leading-relaxed text-stone-500">
                  {hero.description}
                </p>

                <div className="mt-8">
                  <p className="font-serif text-xl text-stone-900 sm:text-2xl">
                    <span className="text-stone-500">Стоимость: </span>
                    <span className="text-[var(--dl-gold-bright)]">{hero.price}</span>
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <Link href={orderHref} className="btn btn-primary sm:min-w-[220px]">
                      {siteContent.cta.orderParty}
                    </Link>
                    <a
                      href={`tel:${siteContent.contact.phoneTel}`}
                      className="btn btn-outline sm:min-w-[220px]"
                    >
                      {siteContent.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden dl-media-frame">
                <Image
                  src={hero.image.src}
                  alt={hero.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover dl-photo"
                />
              </div>
            </div>
          </div>
        </section>

        <GoldFadeDivider />

        <section className="section-lg section-atmosphere section-atmosphere-violet">
          <div className="container">
            <div className="space-y-8">
              <div className="dl-form-panel max-w-4xl rounded-2xl p-6 sm:p-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  О программе
                </p>
                <h2 className="mb-5 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
                  {overview.title}
                </h2>
                <div className="space-y-4 text-sm leading-relaxed text-stone-500 sm:text-base">
                  {overview.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {includes.map((item) => (
                  <article key={item.title} className="dl-glass-card-gold p-5 sm:p-6">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                      В программе
                    </p>
                    <h3 className="mb-2 font-serif text-xl font-medium text-stone-900">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-500">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <GoldFadeDivider />

        <section className="section-lg section-atmosphere section-atmosphere-gold">
          <div className="container">
            <div className="mb-10 max-w-3xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                Преимущества
              </p>
              <h2 className="font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
                Почему выбирают эту программу
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3 md:gap-6">
              {advantages.map((item) => (
                <article key={item.title} className="dl-glass-card-gold flex h-full gap-3 p-5 sm:p-6">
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
                    <h3 className="mb-1 text-base font-medium leading-snug text-stone-900">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-500">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="dl-stat-tile-gold px-4 py-6 text-center">
                  <p className="mb-1 font-serif text-3xl font-medium text-stone-900 sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="text-sm text-stone-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <GoldFadeDivider />

        <section className="section-lg section-atmosphere section-atmosphere-violet">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
              <article className="dl-review-card p-6 sm:p-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  {review.title}
                </p>
                <blockquote className="dl-review-card__quote mb-5">«{review.text}»</blockquote>
                <div className="dl-review-card__meta">
                  <div className="dl-review-card__avatar" aria-hidden>
                    <span>{review.author.split(' ').map((part) => part[0]).join('')}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-stone-900">{review.author}</p>
                    <p className="text-xs text-stone-500">{review.event}</p>
                  </div>
                </div>
              </article>

              <div className="dl-form-panel rounded-2xl p-6 sm:p-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
                  Заявка
                </p>
                <h2 className="mb-5 font-serif text-2xl font-medium text-stone-900 sm:text-3xl">
                  {booking.title}
                </h2>
                <div className="space-y-4">
                  {booking.items.map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--dl-gold-soft)]">
                        <svg
                          className="h-4 w-4 text-amber-400 dl-icon-neon-gold"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-base font-medium text-stone-900">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-stone-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href={orderHref} className="btn btn-primary">
                    Оставить заявку
                  </Link>
                  <a
                    href={siteContent.contact.vkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    {siteContent.cta.writeVk}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  )
}
