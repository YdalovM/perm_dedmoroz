import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { ServicesPage, Contacts } from '@/components/sections'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { SITE_URL } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const title = 'Программы аниматоров'
const description =
  'Полный каталог анимационных программ: дни рождения, корпоративы, новогодние программы. Дед Мороз и Снегурочка в Перми.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/services' }),
}

export default function ProgramsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Услуги', path: '/services' },
        ]}
      />
      <PageLayout>
      <div className="pt-20">
        <ServicesPage />
        <Contacts />
      </div>
    </PageLayout>
    </>
  )
}
