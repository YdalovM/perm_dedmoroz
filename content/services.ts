import { buildContactsOrderHref, type OrderEventType } from '@/lib/order-form-prefill'

export type ServiceItem = {
  id: string
  title: string
  image: string
  imagePosition?: string
  price: string
  catalogSubtitle: string
  homeDescription: string
  href?: string
  eventType?: OrderEventType
}

/**
 * Единый источник данных по услугам для карточек, SEO-посадочных и переходов в форму.
 */
export const allServices: ServiceItem[] = [
  {
    id: 'new-year',
    title: 'Новогодние выезды Деда Мороза и Снегурочки',
    image: '/album/photo22.webp',
    imagePosition: 'center 22%',
    price: 'от 3 000 руб.',
    catalogSubtitle: 'Мини-программа, шоу со спецэффектами, корпоратив, школы и улица',
    homeDescription:
      'Домой, в сад, в школу, на корпоратив и на улицу — от десяти минут до большого шоу',
    href: '/services/novogodnie-prazdniki',
    eventType: 'new-year',
  },
  {
    id: 'fairy-tale',
    title: 'Девичники и фотодни',
    image: '/album/photo23.webp',
    price: 'по запросу',
    catalogSubtitle: 'Авторские девичники для мам и девушек и фотодни в красивых локациях',
    homeDescription: 'Воскресные девичники и фотодни: локация, стол, тема и фото каждой',
    href: '/services/foto-and-timbilding',
    eventType: 'other',
  },
  {
    id: 'bear-mikhail',
    title: 'Выездное поздравление от Мишки',
    image: '/album/photo5.webp',
    price: 'от 2 500 руб.',
    catalogSubtitle:
      'Добрый Мишка закружит в танце, поднимет настроение и оставит фото и видеоролик на память',
    homeDescription:
      'Добрый и внимательный Мишка закружит в танце и оставит яркие фото и видеоролик на память',
    eventType: 'other',
  },
  {
    id: 'maslenitsa',
    title: 'Масленичные гуляния',
    image: '/album/photo9.png',
    imagePosition: 'top',
    price: '12 000 руб.',
    catalogSubtitle: 'Забавы, состязания, традиции и сжигание чучела на вашей территории',
    homeDescription: 'Масленичное гуляние по русским традициям — около 50 минут, два-три персонажа',
    href: '/services/maslenechnye-gulania',
    eventType: 'maslenitsa',
  },
  {
    id: 'birthday',
    title: 'Школьные мероприятия',
    image: '/album/photo25.webp',
    price: 'от 17 000 руб.',
    catalogSubtitle: 'Выпускные и окончание четверти или года',
    homeDescription: 'Выпускные и окончание четверти или года',
    href: '/services/animatory-na-den-rozhdeniya-v-permi',
    eventType: 'birthday',
  },
  {
    id: 'corporate',
    title: 'Выездные корпоративы',
    image: '/album/photo24.webp',
    price: 'по запросу',
    catalogSubtitle: 'Тимбилдинг без «верёвочек»: ведущий, музыка, фотограф',
    homeDescription: 'Выездной тимбилдинг без «верёвочек» и нытья',
    href: '/services/korporativy',
    eventType: 'corporate',
  },
  {
    id: 'neon-show',
    title: 'Детские дни рождения',
    image: '/album/photo1.webp',
    price: 'от 8 000 руб.',
    catalogSubtitle: 'Квест, неон-вечеринка, квиз и фокус-шоу дома',
    homeDescription: 'Квест, неон-вечеринка, квиз и фокус-шоу дома',
    href: '/services/prazdniki-dla-detei',
    eventType: 'childrens-parties',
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
