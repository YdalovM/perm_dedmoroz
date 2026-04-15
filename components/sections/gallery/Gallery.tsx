import Image from 'next/image'
import { siteContent } from '@/content/site'

const { contact } = siteContent

const galleryImages = [
  { id: 1, src: '/album/photo1.webp', alt: 'Дед Мороз и Снегурочка - новогодняя программа', title: 'Новогодняя пара' },
  { id: 2, src: '/album/photo2.webp', alt: 'Масленичная программа в русском костюме', title: 'Масленица' },
  { id: 3, src: '/album/photo3.webp', alt: 'Снегурочка - праздничное поздравление', title: 'Новогоднее поздравление' },
  { id: 4, src: '/album/photo4.webp', alt: 'Дед Мороз и Снегурочка у елки', title: 'Чтение писем' },
  { id: 5, src: '/album/photo5.webp', alt: 'Детская программа с медведем', title: 'Детский праздник' },
  { id: 6, src: '/album/photo6.webp', alt: 'Праздничное мероприятие', title: 'Праздничная программа' },
  { id: 7, src: '/album/photo7.webp', alt: 'Новогодние поздравления', title: 'Поздравления' },
  { id: 8, src: '/album/photo8.webp', alt: 'Снегурочка в белом костюме', title: 'Зимняя сказка' },
]

/** Раскладка 4×3: крупная ячейка слева, четыре справа, нижний ряд — два + широкий кадр (без «дыры») */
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
            Посмотрите, как проходят наши мероприятия — море улыбок и радости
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
                    <div
                      className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      aria-hidden
                    />
                    <div className="absolute bottom-0 left-0 right-0 z-[2] p-3 sm:p-4">
                      <p className="text-sm font-medium leading-snug text-white drop-shadow-md">
                        {image.title}
                      </p>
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
