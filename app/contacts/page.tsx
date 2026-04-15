import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import OrderForm from '@/components/sections/order-form/OrderForm'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { SITE_URL } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const title = 'Заказать аниматоров'
const description =
  'Закажите аниматоров в Перми онлайн! Простая форма заказа, быстрый отклик в течение часа.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/contacts`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/contacts' }),
}

export default function ContactsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Контакты', path: '/contacts' },
        ]}
      />
      <PageLayout>
      <div className="pt-20">
        <OrderForm />
      </div>
    </PageLayout>
    </>
  )
}
