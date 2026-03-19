import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { ServicesPage, Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Программы аниматоров',
  description:
    'Полный каталог анимационных программ: дни рождения, корпоративы, новогодние программы. Дед Мороз и Снегурочка в Перми.',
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
