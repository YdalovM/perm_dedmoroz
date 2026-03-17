import React from 'react'
import styles from './styles.module.scss'
import { Divider } from '@/components/ui'

const galleryImages = [
  {
    id: 1,
    src: '/album/photo1.jpg',
    alt: 'Дед Мороз и Снегурочка держатся за руки - новогодняя программа',
    title: 'Новогодняя пара',
    placeholder: false
  },
  {
    id: 2,
    src: '/album/photo2.jpg',
    alt: 'Девушка в русском народном костюме - масленичная программа',
    title: 'Масленица - русские традиции',
    placeholder: false
  },
  {
    id: 3,
    src: '/album/photo3.jpg',
    alt: 'Снегурочка с шариком "С Новым Годом!" - праздничное поздравление',
    title: 'Новогоднее поздравление',
    placeholder: false
  },
  {
    id: 4,
    src: '/album/photo4.jpg',
    alt: 'Дед Мороз и Снегурочка с письмами у елки - новогодняя программа',
    title: 'Чтение новогодних писем',
    placeholder: false
  },
  {
    id: 5,
    src: '/album/photo5.jpg',
    alt: 'Детская программа с белым медведем - развлечения для детей',
    title: 'Детский праздник с мишкой',
    placeholder: false
  },
  {
    id: 6,
    src: '/album/photo6.jpg',
    alt: 'Детская программа с белым медведем и цветами - праздничное мероприятие',
    title: 'Праздничная программа с медведем',
    placeholder: false
  },
  {
    id: 7,
    src: '/album/photo7.jpg',
    alt: 'Дед Мороз и Снегурочка с письмами - новогодние поздравления',
    title: 'Новогодние поздравления',
    placeholder: false
  },
  {
    id: 8,
    src: '/album/photo8.jpg',
    alt: 'Снегурочка в белоснежном костюме - зимняя сказка',
    title: 'Зимняя сказка - Снегурочка',
    placeholder: false
  },
]

const Gallery: React.FC = () => {
  return (
    <>
      <Divider />
      <section className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h3>Наши работы</h3>
            <h2>Галерея счастливых моментов</h2>
            <p>Посмотрите, как проходят наши праздники - море улыбок и радости!</p>
          </div>

          <div className={styles.grid}>
            {galleryImages.map(image => (
              <div key={image.id} className={styles.imageCard}>
                <div className={styles.imageWrapper}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                  <div className={styles.overlay}>
                    <h4>{image.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.cta}>
            <p>Хотите увидеть больше фото с наших мероприятий?</p>
            <a
              href="https://vk.com/duetsnigirevs"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.vkLink}
            >
              Смотреть все фото ВКонтакте
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Gallery
