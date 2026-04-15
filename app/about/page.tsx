import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Reviews, Contacts } from '@/components/sections'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { SITE_URL } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const title = 'О нас'
const description =
  'Познакомьтесь с Дуэтом Снигиревых — профессиональными аниматорами с 11-летним опытом. Более 1000 проведенных праздников в Перми.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/about' }),
}

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Главная', path: '/' },
          { name: 'О нас', path: '/about' },
        ]}
      />
      <PageLayout>
      <div className="pt-20">
        <Team />
        <Reviews />
        <Contacts />
      </div>
    </PageLayout>
    </>
  )
}
