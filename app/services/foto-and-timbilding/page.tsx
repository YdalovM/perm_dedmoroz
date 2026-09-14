import type { Metadata } from 'next'
import { ServiceProgramPage } from '@/components/sections/services/ServiceProgramPage'
import { fairyTaleServicePage } from '@/content/service-pages'
import { buildSocialMetadata } from '@/lib/social-metadata'
import { getSiteUrl } from '@/lib/site'

const { metadata: seo, path } = fairyTaleServicePage

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: `${getSiteUrl()}${path}`,
  },
  ...buildSocialMetadata({ titleSegment: seo.title, description: seo.description, path }),
}

export default function FairyTalePage() {
  return <ServiceProgramPage content={fairyTaleServicePage} />
}
