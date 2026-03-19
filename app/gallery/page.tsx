import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Gallery, Contacts } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Фотогалерея',
  description:
    'Посмотрите фото с наших мероприятий! Счастливые дети, яркие костюмы, незабываемые моменты праздников.',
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
