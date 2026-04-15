import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Gallery, Contacts } from '@/components/sections'
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd'
import { SITE_URL } from '@/lib/site'
import { buildSocialMetadata } from '@/lib/social-metadata'

const title = 'Фотогалерея'
const description =
  'Посмотрите фото с наших мероприятий! Счастливые дети, яркие костюмы, незабываемые моменты праздников.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
  ...buildSocialMetadata({ titleSegment: title, description, path: '/gallery' }),
}

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Главная', path: '/' },
          { name: 'Галерея', path: '/gallery' },
        ]}
      />
      <PageLayout>
      <div className="pt-20">
        <Gallery />
        <Contacts />
      </div>
    </PageLayout>
    </>
  )
}
