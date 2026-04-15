import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { ServicesPage, Contacts } from '@/components/sections'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GoldFadeDivider } from '@/components/ui'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const { title, description } = siteContent.pages.services

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${getSiteUrl()}/services`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/services' }),
}

export default function ProgramsPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Breadcrumbs
          items={[
            { name: 'Главная', path: '/' },
            { name: 'Услуги', path: '/services' },
          ]}
        />
        <ServicesPage />
        <GoldFadeDivider />
        <Contacts />
      </div>
    </PageLayout>
  )
}
