import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Team, Reviews, Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'О нас',
  description:
    'Познакомьтесь с семейным Дуэтом Снигирёвых — Юлия и Павел. 11 лет в топе детских праздников, тысячи успешных выездов по всему Пермскому краю.',
}

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Team />
        <Reviews />
        <Contacts />
      </div>
    </PageLayout>
  )
}
