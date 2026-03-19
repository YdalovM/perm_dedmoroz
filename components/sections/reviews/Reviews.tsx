const reviews = [
  {
    id: 1,
    name: 'Анна Петрова',
    text: 'Дуэт Снигиревых провели день рождения моей дочки на высшем уровне! Дети были в восторге, а Дед Мороз и Снегурочка такие артистичные и добрые.',
    event: 'День рождения',
  },
  {
    id: 2,
    name: 'Михаил Сидоров',
    text: 'Заказывали новогоднюю программу для корпоратива. Все сотрудники и их дети остались довольны! Профессиональный подход, красивые костюмы.',
    event: 'Корпоратив',
  },
  {
    id: 3,
    name: 'Елена Козлова',
    text: 'Уже третий год подряд заказываем Деда Мороза у Дуэта Снигиревых. Программа каждый раз разная, дети счастливы. Рекомендую всем!',
    event: 'Новогодняя программа',
  },
]

export default function Reviews() {
  return (
    <section className="section-lg bg-stone-50">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-rose-800 mb-4 tracking-wide uppercase">
            Отзывы
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-900">
            Что говорят клиенты
          </h2>
          <p className="text-lg text-stone-500">
            Более 1000 довольных семей в Перми уже выбрали нас для своих праздников
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="bg-white p-8 rounded-xl border border-stone-200"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-stone-700 leading-relaxed mb-6">
                «{review.text}»
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center">
                  <span className="text-sm font-medium text-stone-500">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm text-stone-900">{review.name}</p>
                  <p className="text-xs text-stone-500">{review.event}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
          <div className="text-center">
            <p className="text-4xl font-serif font-medium text-stone-900">1000+</p>
            <p className="text-sm text-stone-500 mt-1">Довольных клиентов</p>
          </div>
          <div className="hidden sm:block w-px h-16 bg-stone-200" />
          <div className="text-center">
            <p className="text-4xl font-serif font-medium text-stone-900">5.0</p>
            <p className="text-sm text-stone-500 mt-1">Средняя оценка</p>
          </div>
          <div className="hidden sm:block w-px h-16 bg-stone-200" />
          <div className="text-center">
            <a
              href="https://vk.com/duetsnigirevs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-rose-800 hover:underline"
            >
              Читать отзывы ВК
            </a>
            <p className="text-sm text-stone-500 mt-1">50+ отзывов</p>
          </div>
        </div>
      </div>
    </section>
  )
}
