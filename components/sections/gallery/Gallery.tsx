import React from 'react'
import styles from './styles.module.scss'
import { Divider } from '@/components/ui'

const galleryImages = [
  {
    id: 1,
    src: '/gallery/birthday-1.jpg',
    alt: 'День рождения с аниматорами',
    title: 'День рождения Маши, 6 лет',
  },
  {
    id: 2,
    src: '/gallery/new-year-1.jpg',
    alt: 'Новогодняя программа Дед Мороз и Снегурочка',
    title: 'Новогодний корпоратив',
  },
  {
    id: 3,
    src: '/gallery/corporate-1.jpg',
    alt: 'Корпоративное мероприятие с аниматорами',
    title: 'Семейный праздник',
  },
  {
    id: 4,
    src: '/gallery/theme-party-1.jpg',
    alt: 'Тематическая вечеринка',
    title: 'Пиратская вечеринка',
  },
  {
    id: 5,
    src: '/gallery/kids-show-1.jpg',
    alt: 'Детское шоу программа',
    title: 'Шоу мыльных пузырей',
  },
  {
    id: 6,
    src: '/gallery/maslenitsa-1.jpg',
    alt: 'Масленица с аниматорами',
    title: 'Масленица в детском саду',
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
