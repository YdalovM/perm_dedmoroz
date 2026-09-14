import type { Metadata } from 'next'
import { ServiceProgramPage } from '@/components/sections/services/ServiceProgramPage'
import { corporateServicePage } from '@/content/service-pages'
import { buildSocialMetadata } from '@/lib/social-metadata'
import { getSiteUrl } from '@/lib/site'

const { metadata: seo, path } = corporateServicePage

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: `${getSiteUrl()}${path}`,
  },
  ...buildSocialMetadata({ titleSegment: seo.title, description: seo.description, path }),
}

export default function CorporateServicePage() {
  return <ServiceProgramPage content={corporateServicePage} />
}
