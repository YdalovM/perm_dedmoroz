import { Metadata } from 'next'
import { PageLayout } from '@/components/layout'
import { Gallery, Reviews, Contacts } from '@/components/sections'
import { SectionDivider } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Фотогалерея - Наши праздники и довольные дети',
  description:
    'Посмотрите фото с наших мероприятий! Счастливые дети, яркие костюмы, незабываемые моменты праздников от Дуэта Снигиревых в Перми.',
  keywords: [
    'фото аниматоров Пермь',
    'детские праздники фото',
    'дед мороз фото',
    'галерея праздников',
  ],
}

export default function GalleryPage() {
  return (
    <PageLayout>
      <div className="pt-20">
        <Gallery />
        <SectionDivider variant="dots" />
        <Reviews />
        <SectionDivider variant="line" />
        <Contacts />
        <SectionDivider variant="wave" />
      </div>
    </PageLayout>
  )
}
