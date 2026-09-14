import type { Metadata } from 'next'
import { ServiceProgramPage } from '@/components/sections/services/ServiceProgramPage'
import { newYearServicePage } from '@/content/service-pages'
import { buildSocialMetadata } from '@/lib/social-metadata'
import { getSiteUrl } from '@/lib/site'

const { metadata: seo, path } = newYearServicePage

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: `${getSiteUrl()}${path}`,
  },
  ...buildSocialMetadata({ titleSegment: seo.title, description: seo.description, path }),
}

export default function NewYearPage() {
  return <ServiceProgramPage content={newYearServicePage} />
}
