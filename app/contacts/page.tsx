import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import OrderForm from '@/components/sections/order-form/OrderForm'

export const metadata: Metadata = {
  title: 'Заказать аниматоров',
  description:
    'Закажите аниматоров в Перми онлайн! Простая форма заказа, быстрый отклик в течение часа.',
}

export default function ContactsPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <OrderForm />
      </div>
    </PageLayout>
  )
}
