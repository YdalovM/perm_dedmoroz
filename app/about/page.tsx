import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Reviews, Contacts } from '@/components/sections'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GoldFadeDivider } from '@/components/ui'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const { title, description } = siteContent.pages.about

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${getSiteUrl()}/about`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/about' }),
}

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Breadcrumbs
          items={[
            { name: 'Главная', path: '/' },
            { name: 'О нас', path: '/about' },
          ]}
        />
        <div className="about-page-content">
          <Team />
          <GoldFadeDivider />
          <Reviews />
          <GoldFadeDivider />
          <Contacts />
        </div>
      </div>
    </PageLayout>
  )
}
