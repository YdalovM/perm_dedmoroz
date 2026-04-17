import { Metadata } from 'next'
import { Suspense } from 'react'
import { PageLayout } from '@/components/layout'
import OrderForm from '@/components/sections/order-form/OrderForm'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const { title, description } = siteContent.pages.contacts

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${getSiteUrl()}/contacts`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/contacts' }),
}

export default function ContactsPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Breadcrumbs
          items={[
            { name: 'Главная', path: '/' },
            { name: 'Контакты', path: '/contacts' },
          ]}
        />
        <Suspense fallback={null}>
          <OrderForm />
        </Suspense>
      </div>
    </PageLayout>
  )
}
