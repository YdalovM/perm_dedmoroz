import Image from 'next/image'
import { siteContent } from '@/content/site'

const { contact } = siteContent

const galleryImages = [
  { id: 1, src: '/album/photo1.webp', alt: 'Дед Мороз и Снегурочка - новогодняя программа' },
  { id: 2, src: '/album/photo2.webp', alt: 'Масленичная программа в русском костюме' },
  { id: 3, src: '/album/photo3.webp', alt: 'Снегурочка - праздничное поздравление' },
  { id: 4, src: '/album/photo4.webp', alt: 'Дед Мороз и Снегурочка у елки' },
  { id: 5, src: '/album/photo5.webp', alt: 'Детская программа с медведем' },
  { id: 6, src: '/album/photo6.webp', alt: 'Праздничное мероприятие' },
  { id: 7, src: '/album/photo7.webp', alt: 'Новогодние поздравления' },
  { id: 8, src: '/album/photo8.webp', alt: 'Снегурочка в белом костюме' },
]

const moreGalleryImages = [
  { id: 10, src: '/album/photo10.webp', alt: 'Дед Мороз и Снегурочка в праздничных костюмах' },
  { id: 11, src: '/album/photo11.webp', alt: 'Дуэт Снигиревых с гостями на празднике' },
  { id: 12, src: '/album/photo12.webp', alt: 'Снегурочка и Дед Мороз у новогодней елки' },
  { id: 13, src: '/album/photo13.webp', alt: 'Снегурочка на праздничной фотозоне' },
  { id: 14, src: '/album/photo14.webp', alt: 'Дети с подарками после новогоднего праздника' },
  { id: 15, src: '/album/photo15.webp', alt: 'Снегурочка ведет уличную программу' },
  { id: 16, src: '/album/photo16.webp', alt: 'Уличный новогодний праздник во дворе' },
  { id: 17, src: '/album/photo17.webp', alt: 'Снегурочка и Дед Мороз на уличной елке' },
  { id: 18, src: '/album/photo18.webp', alt: 'Дед Мороз и Снегурочка с ребенком на празднике' },
  { id: 19, src: '/album/photo19.webp', alt: 'Дед Мороз ведет уличное поздравление' },
  { id: 20, src: '/album/photo20.webp', alt: 'Дед Мороз и Снегурочка с новогодним подарком' },
  { id: 23, src: '/album/photo23.webp', alt: 'Девичник за общим столом' },
  { id: 29, src: '/album/photo29.webp', alt: 'Участницы девичника' },
  { id: 37, src: '/album/photo37.webp', alt: 'Девичник в деревянном доме' },
  { id: 40, src: '/album/photo40.webp', alt: 'Девичник в чане' },
  { id: 39, src: '/album/photo39.webp', alt: 'Участницы девичника в чане' },
  { id: 30, src: '/album/photo30.webp', alt: 'Фотодень у белого автомобиля' },
  { id: 32, src: '/album/photo32.webp', alt: 'Фотодень у открытой двери автомобиля' },
  { id: 25, src: '/album/photo25.webp', alt: 'Школьный праздник с Дедом Морозом и Снегурочкой' },
  { id: 24, src: '/album/photo24.webp', alt: 'Новогодний корпоратив' },
  { id: 28, src: '/album/photo28.webp', alt: 'Гости корпоратива с Дедом Морозом и Снегурочкой' },
  { id: 26, src: '/album/photo26.webp', alt: 'Уличный новогодний праздник во дворе' },
  { id: 27, src: '/album/photo27.webp', alt: 'Уличная новогодняя программа для детей' },
]

/** Раскладка 4×3: крупная ячейка слева, четыре справа, нижний ряд - два + широкий кадр (без «дыры») */
const GALLERY_LG_PLACEMENT: string[] = [
  'lg:col-span-2 lg:row-span-2 lg:col-start-1 lg:row-start-1',
  'lg:col-start-3 lg:row-start-1',
  'lg:col-start-4 lg:row-start-1',
  'lg:col-start-3 lg:row-start-2',
  'lg:col-start-4 lg:row-start-2',
  'lg:col-start-1 lg:row-start-3',
  'lg:col-start-2 lg:row-start-3',
  'lg:col-start-3 lg:col-span-2 lg:row-start-3',
]

export default function Gallery() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-ember">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-14">
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)] dl-text-neon-gold">
            Галерея
          </p>
          <h2 className="mb-6 font-serif text-3xl font-medium text-stone-900 sm:text-4xl lg:text-5xl">
            Наши праздники
          </h2>
          <p className="text-pretty text-lg text-stone-500">
            Посмотрите, как проходят наши мероприятия - море улыбок и радости
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="dl-form-panel dl-gallery-shell min-w-0 rounded-2xl p-4 transition-[border-color,box-shadow] duration-300 sm:p-5 md:p-8">
            <div className="dl-gallery-panel-inner">
              <div className="gallery-grid w-full min-w-0">
                {galleryImages.map((image, index) => (
                  <article
                    key={image.id}
                    className={`gallery-item group ${GALLERY_LG_PLACEMENT[index] ?? ''}`}
                  >
                    <div className="relative h-full min-h-0 w-full gallery-item__media">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 1023px) 50vw, 25vw"
                        className="object-cover dl-photo transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </article>
                ))}
              </div>

              <div className="gallery-grid gallery-grid--more mt-3 w-full min-w-0 sm:mt-4">
                {moreGalleryImages.map(image => (
                  <article key={image.id} className="gallery-item group">
                    <div className="relative h-full min-h-0 w-full gallery-item__media">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 1023px) 50vw, 25vw"
                        className="object-cover object-top dl-photo transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[var(--dl-border)]/80 pt-8 text-center">
              <p className="mb-4 text-stone-500">Хотите увидеть больше фото?</p>
              <a
                href={contact.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Смотреть все в ВКонтакте
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
