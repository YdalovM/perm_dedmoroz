import type { Metadata } from 'next'
import { Hero, Services, Reviews, Contacts } from '@/components/sections'
import { PageLayout } from '@/components/layout'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Аниматоры в Перми — Дед Мороз, Снегурочка, детские праздники',
  description:
    'Заказать аниматоров в Перми: Дед Мороз и Снегурочка на дом, дни рождения, корпоративы, тематические программы. Дуэт Снигиревых — 11 лет опыта, 1000+ праздников.',
  alternates: {
    canonical: `${SITE_URL}/`,
  },
}

export default function Home() {
  const digits = '3211123332111233' // карту хранят строкой, не number
  const masked = `•••• •••• •••• ${digits.slice(-4)}`
  return (
    <PageLayout>
      <Hero />
      <Services />
      <Reviews />
      <Contacts />
    </PageLayout>
  )
}
