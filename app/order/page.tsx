import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'О нас',
  description:
    'Познакомьтесь с командой Дуэт Снигиревых — профессиональными аниматорами с 11-летним опытом в Перми.',
}

export default function OrderPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Team />
        <Contacts />
      </div>
    </PageLayout>
  )
}
