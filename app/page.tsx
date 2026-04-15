import type { Metadata } from 'next'
import { Hero, Services, Reviews, Contacts } from '@/components/sections'
import { PageLayout } from '@/components/layout'
import { SITE_URL } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const title = 'Аниматоры в Перми — Дед Мороз, Снегурочка, детские праздники'
const description =
  'Заказать аниматоров в Перми: Дед Мороз и Снегурочка на дом, дни рождения, корпоративы, тематические программы. Дуэт Снигиревых — 11 лет опыта, 1000+ праздников.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/' }),
}

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Services />
      <Reviews />
      <Contacts />
    </PageLayout>
  )
}
