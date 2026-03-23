import Image from 'next/image'

const galleryImages = [
  { id: 1, src: '/album/photo1.jpg', alt: 'Дед Мороз и Снегурочка - новогодняя программа', title: 'Новогодняя пара' },
  { id: 2, src: '/album/photo2.jpg', alt: 'Масленичная программа в русском костюме', title: 'Масленица' },
  { id: 3, src: '/album/photo3.jpg', alt: 'Снегурочка - праздничное поздравление', title: 'Новогоднее поздравление' },
  { id: 4, src: '/album/photo4.jpg', alt: 'Дед Мороз и Снегурочка у елки', title: 'Чтение писем' },
  { id: 5, src: '/album/photo5.jpg', alt: 'Детская программа с медведем', title: 'Детский праздник' },
  { id: 6, src: '/album/photo6.jpg', alt: 'Праздничное мероприятие', title: 'Праздничная программа' },
  { id: 7, src: '/album/photo7.jpg', alt: 'Новогодние поздравления', title: 'Поздравления' },
  { id: 8, src: '/album/photo8.jpg', alt: 'Снегурочка в белом костюме', title: 'Зимняя сказка' },
]

export default function Gallery() {
  return (
    <section className="section-lg bg-stone-100">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-rose-700 mb-4 tracking-wide uppercase">
            Галерея
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-900">
            Наши праздники
          </h1>
          <p className="text-lg text-stone-600">
            Посмотрите, как проходят наши мероприятия — море улыбок и радости
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-xl bg-stone-200 border-2 border-stone-300 shadow-md ${
                index === 0 || index === 5 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className={`relative ${index === 0 || index === 5 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{image.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-stone-600 mb-4">Хотите увидеть больше фото?</p>
          <a
            href="https://vk.com/duetsnigirevs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Смотреть все в ВКонтакте
          </a>
        </div>
      </div>
    </section>
  )
}
