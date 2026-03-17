import styles from './styles.module.scss'
import { Divider } from '@/components/ui'

const allReviews = [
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
    },
    {
        id: 3,
        name: 'Елена Козлова',
        rating: 5,
        text: 'Масленичные гуляния в детском саду прошли просто замечательно! Дети узнали много нового о традициях, поиграли в народные игры. Спасибо за праздник!',
        date: '12 марта 2023',
        event: 'Масленица в детском саду'
    },
    {
        id: 4,
        name: 'Дмитрий Волков',
        rating: 5,
        text: 'Ростовой мишка Михаил покорил сердце моего сына! Такой милый и добрый персонаж. Ребенок до сих пор вспоминает этот день с улыбкой.',
        date: '5 ноября 2023',
        event: 'День рождения, 4 года'
    },
    {
        id: 5,
        name: 'Светлана Морозова',
        rating: 5,
        text: 'Неоновая программа просто потрясающая! Дети были в восторге от светящихся костюмов и интерактивных игр. Современно и очень красиво!',
        date: '20 января 2024',
        event: 'День рождения, 8 лет'
    },
    {
        id: 6,
        name: 'Алексей Иванов',
        rating: 5,
        text: 'Экспресс-поздравление прошло отлично! За 30 минут аниматоры успели создать настоящий праздник. Ребенок был счастлив, а мы довольны качеством.',
        date: '10 февраля 2024',
        event: 'Экспресс-поздравление'
    }
]

export default function ReviewsPage() {
    return (
        <>
            <Divider />
            <section className={styles.reviewsPage} id="reviews">
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h2>Все отзывы наших клиентов</h2>
                        <p>Более 1000 довольных семей в Перми доверили нам свои праздники</p>
                    </div>

                    <div className={styles.reviewsGrid}>
                        {allReviews.map((review) => (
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

                        <a
                            href="https://vk.com/duetsnigirevs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.vkLink}
                        >
                            Еще больше отзывов ВКонтакте
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}