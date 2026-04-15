import { siteContent } from '@/content/site'

const { contact } = siteContent

const allReviews = [
  {
    id: 1,
    name: 'Анна Петрова',
    text: 'Дуэт Снигиревых провели день рождения моей дочки на высшем уровне! Дети были в восторге, а Дед Мороз и Снегурочка такие артистичные и добрые.',
    event: 'День рождения',
    date: '15 декабря 2023',
  },
  {
    id: 2,
    name: 'Михаил Сидоров',
    text: 'Заказывали новогоднюю программу для корпоратива. Все сотрудники и их дети остались довольны! Профессиональный подход, красивые костюмы.',
    event: 'Корпоратив',
    date: '28 декабря 2023',
  },
  {
    id: 3,
    name: 'Елена Козлова',
    text: 'Масленичные гуляния в детском саду прошли замечательно! Дети узнали много нового о традициях, поиграли в народные игры.',
    event: 'Масленица',
    date: '12 марта 2023',
  },
  {
    id: 4,
    name: 'Дмитрий Волков',
    text: 'Ростовой мишка Михаил покорил сердце моего сына! Такой милый и добрый персонаж. Ребенок до сих пор вспоминает этот день с улыбкой.',
    event: 'День рождения',
    date: '5 ноября 2023',
  },
  {
    id: 5,
    name: 'Светлана Морозова',
    text: 'Неоновая программа просто потрясающая! Дети были в восторге от светящихся костюмов и интерактивных игр. Современно и очень красиво!',
    event: 'Неоновая программа',
    date: '20 января 2024',
  },
  {
    id: 6,
    name: 'Алексей Иванов',
    text: 'Экспресс-поздравление прошло отлично! За 30 минут аниматоры успели создать настоящий праздник. Ребенок был счастлив.',
    event: 'Экспресс-поздравление',
    date: '10 февраля 2024',
  },
]

export default function ReviewsPage() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-violet" id="reviews">
      <div className="container">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)] dl-text-neon-gold">
            Отзывы
          </p>
          <h2 className="mb-6 font-serif text-3xl font-medium text-stone-900 sm:text-4xl lg:text-5xl">
            Что говорят наши клиенты
          </h2>
          <p className="text-pretty text-lg text-stone-500">
            Более 1000 довольных семей в Перми доверили нам свои праздники
          </p>
        </div>

        {/* Reviews Grid: две колонки до xl — шире текст */}
        <div className="mb-16 grid items-start gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className="dl-review-card flex flex-col p-5 sm:p-6"
            >
              <div className="mb-3 flex items-center gap-0.5" aria-hidden>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4 text-amber-500 dl-icon-neon-gold sm:h-5 sm:w-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="dl-review-card__quote mb-5">
                «{review.text}»
              </blockquote>

              <div className="dl-review-card__meta justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="dl-review-card__avatar" aria-hidden>
                    <span>{review.name.split(' ').map((n) => n[0]).join('')}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-stone-900">{review.name}</p>
                    <p className="text-xs text-stone-500">{review.event}</p>
                  </div>
                </div>
                <p className="flex-shrink-0 text-right text-xs text-stone-500">{review.date}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Stats & CTA */}
        <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-16">
          <div className="text-center">
            <p className="font-serif text-3xl font-medium text-stone-900">1000+</p>
            <p className="mt-1 text-sm text-stone-500">Довольных клиентов</p>
          </div>
          <div className="hidden h-12 w-px bg-stone-200 sm:block" />
          <div className="text-center">
            <p className="font-serif text-3xl font-medium text-stone-900">5.0</p>
            <p className="mt-1 text-sm text-stone-500">Средняя оценка</p>
          </div>
          <div className="hidden h-12 w-px bg-stone-200 sm:block" />
          <a
            href={contact.vkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Ещё отзывы в ВК
          </a>
        </div>
      </div>
    </section>
  )
}
