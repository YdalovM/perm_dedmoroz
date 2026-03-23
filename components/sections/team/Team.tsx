import Link from 'next/link'
import Image from 'next/image'

const stats = [
  { number: '1000+', label: 'Праздников' },
  { number: '5.0', label: 'Рейтинг' },
  { number: '11', label: 'Лет опыта' },
  { number: '15+', label: 'Программ' },
]

const features = [
  {
    title: 'Лазер и неон',
    description: 'Современные световые эффекты для незабываемых впечатлений',
  },
  {
    title: 'Дым-машина',
    description: 'Создаем волшебную атмосферу на каждом мероприятии',
  },
  {
    title: 'Неоновый грим',
    description: 'Яркие образы для детей и взрослых',
  },
  {
    title: 'Шоу мыльных пузырей',
    description: 'Завораживающее представление в нашем арсенале',
  },
]

const team = [
  {
    name: 'Павел Снигирёв',
    role: 'Ведущий аниматор, Дед Мороз',
    description: 'Более 11 лет опыта в событийной сфере. Специализируется на новогодних программах и масленичных гуляниях.',
    initials: 'ПС',
  },
  {
    name: 'Юлия Снигирёва',
    role: 'Ведущий аниматор, Снегурочка',
    description: 'Создает теплую атмосферу и находит общий язык с самыми застенчивыми детьми. Работает со школами и детскими садами.',
    initials: 'ЮС',
  },
]

export default function Team() {
  return (
    <section className="section-lg bg-stone-100">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-rose-700 mb-4 tracking-wide uppercase">
            О нас
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 text-stone-900">
            Дуэт Снигирёвых
          </h1>
          <p className="text-lg text-stone-600">
            Семейный дуэт — вот уже 11 лет дарим радость взрослым и детям
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl border-2 border-stone-300 shadow-md">
              <p className="text-3xl sm:text-4xl font-serif font-medium mb-1 text-stone-900">{stat.number}</p>
              <p className="text-sm text-stone-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-6 text-stone-900">Наша история</h2>
            <div className="space-y-4 text-stone-600">
              <p>
                Мы начинали с маленьких домашних елок, а сегодня у нас целая команда 
                и за плечами — тысячи успешных выездов. Нас знают многие ТСЖ, 
                организации, школы и детские сады города.
              </p>
              <p>
                За нашими плечами тысячи успешных выездов: от камерных домашних поздравлений 
                до масштабных уличных гуляний на 200+ человек.
              </p>
              <p>
                Наша миссия проста: показать детям, как весело и здорово проводить время вместе. 
                А взрослых на мгновение окунуть в детство и ощутить ещё раз это беззаботное время.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-200 border-2 border-stone-300 shadow-md">
            <Image
              src="/album/photo4.jpg"
              alt="Дуэт Снигиревых"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-8 text-center text-stone-900">
            В нашем арсенале
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border-2 border-stone-300 shadow-md hover:shadow-lg hover:border-stone-400 transition-all">
                <div className="w-10 h-10 rounded-full bg-rose-100 border border-rose-200 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-rose-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-medium mb-2 text-stone-900">{feature.title}</h3>
                <p className="text-sm text-stone-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-8 text-center text-stone-900">
            Познакомьтесь с нами
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border-2 border-stone-300 shadow-md">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-rose-100 border-2 border-rose-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-medium text-rose-700">{member.initials}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-1 text-stone-900">{member.name}</h3>
                    <p className="text-sm text-rose-700 mb-3">{member.role}</p>
                    <p className="text-sm text-stone-600">{member.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-stone-900 rounded-2xl p-8 sm:p-12 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-4 text-white">
            Готовы создать незабываемый праздник?
          </h2>
          <p className="text-stone-400 mb-8 max-w-lg mx-auto">
            Свяжитесь с нами любым удобным способом
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+79058620690" className="btn bg-white text-stone-900 hover:bg-stone-100">
              +7 905 862-06-90
            </a>
            <a
              href="https://vk.com/duetsnigirevs"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-stone-600 text-white hover:bg-stone-800"
            >
              Написать ВКонтакте
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
