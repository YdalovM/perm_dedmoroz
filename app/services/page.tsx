import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { ServicesPage } from '@/components/sections/services'
import { ReviewsPage } from '@/components/sections/reviews'
import { Contacts } from '@/components/sections'
import { ScrollProgress, SectionDivider } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Программы аниматоров - Детские праздники и шоу-программы в Перми',
  description:
    'Полный каталог анимационных программ: дни рождения, корпоративы, новогодние программы, тематические праздники. Дед Мороз и Снегурочка на дом в Перми.',
  keywords: [
    'программы аниматоров Пермь',
    'детский день рождения',
    'новогодние программы',
    'корпоративные мероприятия',
  ],
}

export default function ProgramsPage() {
  return (
    <PageLayout>
      <ScrollProgress />
      <div className="pt-20">
        <ServicesPage />
        <SectionDivider variant="dots" />
        <ReviewsPage />
        <SectionDivider variant="line" />
        <Contacts />
        <SectionDivider variant="wave" />
      </div>
    </PageLayout>
  )
}
