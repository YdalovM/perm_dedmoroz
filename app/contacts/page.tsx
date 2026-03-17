import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import OrderForm from '@/components/sections/order-form/OrderForm'
import { Services, Reviews } from '@/components/sections'
import { ScrollProgress, SectionDivider } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Заказать аниматоров в Перми - Быстрое оформление заявки онлайн',
  description:
    'Закажите аниматоров в Перми онлайн! Простая форма заказа, быстрый отклик в течение часа. Дуэт Снигиревых - профессиональные праздники для детей и взрослых.',
  keywords: [
    'заказать аниматоров онлайн',
    'форма заказа аниматоров',
    'быстрый заказ праздника Пермь',
  ],
}

export default function ContactsPage() {
  return (
    <PageLayout>
      <ScrollProgress />
      <div className="pt-20">
        <OrderForm />
        <SectionDivider variant="wave" />
        <Services />
        <SectionDivider variant="dots" />
        <Reviews />
        <SectionDivider variant="line" />
      </div>
    </PageLayout>
  )
}
