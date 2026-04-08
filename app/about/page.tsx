import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Reviews, Contacts } from '@/components/sections'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'О нас',
  description:
    'Познакомьтесь с Дуэтом Снигиревых — профессиональными аниматорами с 11-летним опытом. Более 1000 проведенных праздников в Перми.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
}

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Team />
        <Reviews />
        <Contacts />
      </div>
    </PageLayout>
  )
}
