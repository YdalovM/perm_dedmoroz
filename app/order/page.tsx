import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team } from '@/components/sections'
import { ScrollProgress, SectionDivider } from '@/components/ui'

export const metadata: Metadata = {
  title: 'О нас - Дуэт Снигиревых | Профессиональные аниматоры в Перми',
  description:
    'Познакомьтесь с командой Дуэт Снигиревых - профессиональными аниматорами с многолетним опытом. Контакты, информация о команде и наши достижения.',
  keywords: [
    'дуэт снигиревых команда',
    'аниматоры пермь о нас',
    'профессиональные аниматоры',
    'контакты аниматоров пермь',
  ],
}

export default function OrderPage() {
  return (
    <PageLayout>
      <ScrollProgress />
      <div className="pt-20">
        <Team />
        <SectionDivider variant="wave" />
      </div>
    </PageLayout>
  )
}
