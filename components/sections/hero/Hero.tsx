import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 bg-stone-900">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <p className="text-sm font-medium text-rose-400 mb-4 tracking-wide uppercase">
              Агентство праздников
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight mb-6 text-white">
              Дуэт Снигирёвых
              <br />
              <span className="text-stone-400">11 лет в топе детских праздников</span>
            </h1>

            <p className="text-lg text-stone-300 leading-relaxed mb-8 max-w-lg">
              Мы — Юлия и Павел. Более 11 лет мы дарим радость детям и взрослым, 
              создаем праздники, которые запоминаются надолго. Программы для школьников, 
              детского сада, выезды на дом.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 mb-10">
              <div>
                <p className="text-3xl font-serif font-medium text-white">1000+</p>
                <p className="text-sm text-stone-400">выездов</p>
              </div>
              <div className="w-px h-12 bg-stone-700" />
              <div>
                <p className="text-3xl font-serif font-medium text-white">11</p>
                <p className="text-sm text-stone-400">лет опыта</p>
              </div>
              <div className="w-px h-12 bg-stone-700" />
              <div>
                <p className="text-3xl font-serif font-medium text-white">200+</p>
                <p className="text-sm text-stone-400">чел. на мероприятиях</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contacts" className="btn btn-primary">
                Заказать праздник
              </Link>
              <a href="tel:+79058620690" className="btn border-2 border-stone-600 text-white hover:bg-stone-800">
                +7 905 862-06-90
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-800 border-2 border-stone-700">
                <Image
                  src="/album/photo7.jpg"
                  alt="Дед Мороз и Снегурочка - Дуэт Снигиревых"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                  loading="eager"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-stone-800 border-2 border-stone-700 p-5 rounded-xl shadow-lg max-w-[200px]">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-stone-300 leading-snug">
                  «Лучший праздник для наших детей!»
                </p>
                <p className="text-xs text-stone-500 mt-2">
                  — Анна П.
                </p>
              </div>

              {/* Accent Shape */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-rose-500/30 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
