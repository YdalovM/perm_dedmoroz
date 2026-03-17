import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Fact, Reviews } from '@/components/sections'
import { SectionDivider } from '@/components/ui'

export const metadata: Metadata = {
  title: 'О нас - Дуэт Снигиревых | Профессиональные аниматоры Перми',
  description:
    'Познакомьтесь с Дуэтом Снигиревых - профессиональными аниматорами с многолетним опытом. Более 1000 проведенных праздников в Перми и крае.',
  keywords: [
    'дуэт снигиревых',
    'о нас аниматоры',
    'опыт работы аниматоров',
    'профессиональные аниматоры Пермь',
  ],
}

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Team />
        <SectionDivider variant="dots" />
        <Fact />
        <SectionDivider variant="line" />
        <Reviews />
        <SectionDivider variant="wave" />
      </div>
    </PageLayout>
  )
}
