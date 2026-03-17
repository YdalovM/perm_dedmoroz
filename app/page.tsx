import { Hero, Services, Reviews, Contacts } from '@/components/sections'
import { PageLayout } from '@/components/layout'
import { ScrollProgress, SectionDivider } from '@/components/ui'

export default function Home() {
  return (
    <PageLayout>
      <ScrollProgress />
      <Hero />
      <SectionDivider variant="wave" />
      <Services />
      <SectionDivider variant="dots" />
      <Reviews />
      <SectionDivider variant="line" />
      <Contacts />
      <SectionDivider variant="wave" />
    </PageLayout>
  )
}
