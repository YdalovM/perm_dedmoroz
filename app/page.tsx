import type { Metadata } from 'next'
import { Hero, AboutPreview, Services, Reviews, Contacts } from '@/components/sections'
import { PageLayout } from '@/components/layout'
import { GoldFadeDivider } from '@/components/ui'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const { title, titleSegment, description } = siteContent.pages.home

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${getSiteUrl()}/`,
  },
  ...buildSocialMetadata({ titleSegment, description, path: '/' }),
}

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <GoldFadeDivider />
      <AboutPreview />
      <GoldFadeDivider />
      <Services />
      <GoldFadeDivider />
      <Reviews />
      <GoldFadeDivider />
      <Contacts />
    </PageLayout>
  )
}
