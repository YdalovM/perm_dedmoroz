import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Gallery, Contacts } from '@/components/sections'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { GoldFadeDivider } from '@/components/ui'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const { title, description } = siteContent.pages.gallery

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${getSiteUrl()}/gallery`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/gallery' }),
}

export default function GalleryPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Breadcrumbs
          items={[
            { name: 'Главная', path: '/' },
            { name: 'Галерея', path: '/gallery' },
          ]}
        />
        <Gallery />
        <GoldFadeDivider />
        <Contacts />
      </div>
    </PageLayout>
  )
}
