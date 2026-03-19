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
    <section className="section-lg bg-white" id="reviews">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-[var(--color-primary)] mb-4 tracking-wide uppercase">
            Отзывы
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-6">
            Что говорят наши клиенты
          </h2>
          <p className="text-lg text-[var(--color-muted)]">
            Более 1000 довольных семей в Перми доверили нам свои праздники
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className="bg-[var(--color-background)] p-6 rounded-xl"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-4 h-4 text-[var(--color-accent)]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-[var(--color-foreground)] text-sm leading-relaxed mb-4">
                «{review.text}»
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                <div>
                  <p className="font-medium text-sm">{review.name}</p>
                  <p className="text-xs text-[var(--color-muted)]">{review.event}</p>
                </div>
                <p className="text-xs text-[var(--color-muted)]">{review.date}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Stats & CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
          <div className="text-center">
            <p className="text-3xl font-serif font-medium">1000+</p>
            <p className="text-sm text-[var(--color-muted)]">Довольных клиентов</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-[var(--color-border)]" />
          <div className="text-center">
            <p className="text-3xl font-serif font-medium">5.0</p>
            <p className="text-sm text-[var(--color-muted)]">Средняя оценка</p>
          </div>
          <div className="hidden sm:block w-px h-12 bg-[var(--color-border)]" />
          <a
            href="https://vk.com/duetsnigirevs"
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
