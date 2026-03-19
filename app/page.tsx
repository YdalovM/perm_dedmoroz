import { Hero, Services, Reviews, Contacts } from '@/components/sections'
import { PageLayout } from '@/components/layout'

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Services />
      <Reviews />
      <Contacts />
    </PageLayout>
  )
}
