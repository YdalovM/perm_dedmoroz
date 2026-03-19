import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Reviews, Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'О нас',
  description:
    'Познакомьтесь с Дуэтом Снигиревых — профессиональными аниматорами с 11-летним опытом. Более 1000 проведенных праздников в Перми.',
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
