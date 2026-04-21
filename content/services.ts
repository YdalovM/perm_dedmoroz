import { buildContactsOrderHref, type OrderEventType } from '@/lib/order-form-prefill'

export type ServiceItem = {
  id: string
  title: string
  image: string
  price: string
  catalogSubtitle: string
  homeDescription: string
  href?: string
  eventType?: OrderEventType
}

/**
 * Единый источник данных по услугам для карточек, SEO-посадочных и переходов в форму.
 * Так ИИ и человек редактируют одну структуру, а не дубли в разных секциях.
 */
export const allServices: ServiceItem[] = [
  {
    id: 'new-year',
    title: 'Новогодние программы',
    image: '/album/photo7.webp',
    price: 'от 3 000 руб.',
    catalogSubtitle: 'Быстрое поздравление от Деда Мороза и Снегурочки на 20-30 минут',
    homeDescription: 'Дед Мороз и Снегурочка с интерактивной программой, играми и подарками',
    eventType: 'new-year',
  },
  {
    id: 'fairy-tale',
    title: 'Путешествие в сказку',
    image: '/album/photo4.webp',
    price: 'от 10 000 руб.',
    catalogSubtitle: 'Полноценный спектакль с играми, конкурсами и подарками',
    homeDescription: 'Полноценный спектакль с играми, конкурсами и подарками',
  },
  {
    id: 'bear-mikhail',
    title: 'Ростовой мишка Михаил',
    image: '/album/photo5.webp',
    price: 'от 1 500 руб.',
    catalogSubtitle: 'Милый медведь для поздравлений и фотосессий',
    homeDescription: 'Милый медведь для поздравлений и фотосессий',
  },
  {
    id: 'maslenitsa',
    title: 'Масленичные гуляния',
    image: '/album/photo2.webp',
    price: 'от 9 500 руб.',
    catalogSubtitle: 'Народные забавы, хороводы и проводы зимы',
    homeDescription: 'Народные забавы, хороводы, блины и проводы зимы в русских традициях',
    eventType: 'maslenitsa',
  },
  {
    id: 'birthday',
    title: 'Детский день рождения',
    image: '/album/photo3.webp',
    price: 'от 5 000 руб.',
    catalogSubtitle: 'Веселый праздник с любимыми персонажами',
    homeDescription: 'Яркий праздник с любимыми персонажами, конкурсами и сюрпризами',
    href: '/services/animatory-na-den-rozhdeniya-v-permi',
    eventType: 'birthday',
  },
  {
    id: 'neon-show',
    title: 'Неоновая программа',
    image: '/album/photo1.webp',
    price: 'от 6 000 руб.',
    catalogSubtitle: 'Современное светящееся шоу с интерактивом и фотозоной',
    homeDescription: 'Современное светящееся шоу с интерактивом и фотозоной',
    href: '/services/',
  },
]

export const featuredServices = allServices.filter(service =>
  ['new-year', 'birthday', 'maslenitsa'].includes(service.id)
)

export const birthdayService = allServices.find(service => service.id === 'birthday')

export function getServiceOrderHref(service: Pick<ServiceItem, 'title' | 'eventType'>) {
  return buildContactsOrderHref({
    serviceName: service.title,
    eventType: service.eventType,
  })
}
