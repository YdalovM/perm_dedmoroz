import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { ServicesPage, Contacts } from '@/components/sections'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Программы аниматоров',
  description:
    'Полный каталог анимационных программ: дни рождения, корпоративы, новогодние программы. Дед Мороз и Снегурочка в Перми.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
}

export default function ProgramsPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <ServicesPage />
        <Contacts />
      </div>
    </PageLayout>
  )
}
