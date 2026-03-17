import styles from './styles.module.scss'
import { Divider } from '@/components/ui'
import Link from 'next/link'

const reviews = [
  {
    id: 1,
    name: 'Анна Петрова',
    rating: 5,
    text: 'Дуэт Снигиревых провели день рождения моей дочки на высшем уровне! Дети были в восторге, а Дед Мороз и Снегурочка такие артистичные и добрые. Обязательно закажем еще!',
    date: '15 декабря 2023',
    event: 'День рождения, 6 лет'
  },
  {
    id: 2,
    name: 'Михаил Сидоров',
    rating: 5,
    text: 'Заказывали новогоднюю программу для корпоратива. Все сотрудники и их дети остались довольны! Профессиональный подход, красивые костюмы, интересная программа.',
    date: '28 декабря 2023',
    event: 'Корпоратив'
  }
]

export default function Reviews() {
  return (
    <>
      <Divider />
      <section className={styles.reviews}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h3>Отзывы</h3>
            <h2>Что говорят наши клиенты</h2>
            <p>Более 1000 довольных семей в Перми уже выбрали нас для своих праздников</p>
          </div>

          <div className={styles.reviewsGrid}>
            {reviews.map((review) => (
              <div key={review.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewerInfo}>
                    <h4>{review.name}</h4>
                    <span className={styles.eventType}>{review.event}</span>
                  </div>
                  <div className={styles.rating}>
                    {[...Array(review.rating)].map((_, i) => (
                      <span key={i} className={styles.star}>⭐</span>
                    ))}
                  </div>
                </div>

                <p className={styles.reviewText}>"{review.text}"</p>

                <div className={styles.reviewDate}>{review.date}</div>
              </div>
            ))}
          </div>

          <div className={styles.cta}>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>1000+</span>
                <span className={styles.statLabel}>Довольных клиентов</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>5.0</span>
                <span className={styles.statLabel}>Средняя оценка</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Отзывов</span>
              </div>
            </div>

            <div className={styles.reviewsActions}>
              <Link href="/services#reviews" className={styles.moreReviewsButton}>
                Читать все отзывы →
              </Link>
              <a
                href="https://vk.com/duetsnigirevs"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.vkLink}
              >
                Отзывы ВКонтакте
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
