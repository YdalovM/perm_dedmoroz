import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Gallery, Contacts } from '@/components/sections'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Фотогалерея',
  description:
    'Посмотрите фото с наших мероприятий! Счастливые дети, яркие костюмы, незабываемые моменты праздников.',
  alternates: {
    canonical: `${SITE_URL}/gallery`,
  },
}

export default function GalleryPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Gallery />
        <Contacts />
      </div>
    </PageLayout>
  )
}
