/**
 * Единый источник бренда, навигации, контактов и SEO-строк (корневые meta, страницы, OG).
 * Шапка и футер читают отсюда же - дублировать URL и подписи в JSX не нужно.
 */
export const siteContent = {
  /** Короткое имя: OG siteName, шаблон title, копирайт. */
  shortName: 'Дуэт Снигиревых',
  alternateName: 'Агентство креативных праздников',

  title: {
    default: 'Дуэт Снигиревых — агентство креативных праздников в Перми',
    template: '%s | Дуэт Снигиревых',
  },

  description:
    'Агентство креативных праздников в Перми. Семейный дуэт Снигиревых: Дед Мороз и Снегурочка, детские праздники, корпоративы, Масленица. 11 лет, тысячи выездов.',

  keywords: [
    'аниматоры Пермь',
    'детские праздники Пермь',
    'дед мороз Пермь',
    'снегурочка Пермь',
    'день рождения ребенка',
    'корпоратив Пермь',
    'дуэт снигиревых',
  ] as const,

  /** Fallback для корневого layout (OG по умолчанию). */
  openGraph: {
    title: 'Дуэт Снигиревых — агентство креативных праздников',
    description: 'Семейный дуэт Снигиревых: праздники для детей и взрослых в Перми и крае.',
  },

  ogImage: '/og-animators-perm.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,

  authors: [{ name: 'Дуэт Снигиревых' }],
  creator: 'Дуэт Снигиревых',

  /** SEO по страницам: title, description для metadata и buildSocialMetadata. */
  pages: {
    home: {
      title: 'Агентство креативных праздников в Перми — Дуэт Снигиревых',
      description:
        'Семейный дуэт Снигиревых: Дед Мороз и Снегурочка на дом, школы, корпоративы, Масленица и девичники. 11 лет, тысячи выездов по Перми и краю.',
    },
    about: {
      title: 'О нас',
      description:
        'Агентство креативных праздников «Дуэт Снигиревых»: 11 лет, тысячи выездов — от домашних ёлок до гуляний на двести и более человек.',
    },
    contacts: {
      title: 'Заказать аниматоров',
      description:
        'Закажите аниматоров в Перми онлайн! Простая форма заказа, быстрый отклик в течение часа.',
    },
    gallery: {
      title: 'Фотогалерея',
      description:
        'Посмотрите фото с наших мероприятий! Счастливые дети, яркие костюмы, незабываемые моменты праздников.',
    },
    services: {
      title: 'Программы праздников',
      description:
        'Новогодние выезды, школьные выпускные, детские дни рождения, корпоративы, Масленица, девичники и фотодни в Перми.',
    },
  },

  /** Основная навигация (шапка, футер). */
  navLinks: [
    { href: '/', label: 'Главная' },
    { href: '/services', label: 'Услуги' },
    { href: '/gallery', label: 'Галерея' },
    { href: '/about', label: 'О нас' },
    { href: '/contacts', label: 'Контакты' },
  ] as const,

  /** Блок «Услуги» в футере. */
  footerServices: [
    { label: 'Новогодние выезды', href: '/services/novogodnie-prazdniki' },
    { label: 'Школьные мероприятия', href: '/services/animatory-na-den-rozhdeniya-v-permi' },
    { label: 'Корпоративы', href: '/services/korporativy' },
    { label: 'Масленица', href: '/services/maslenechnye-gulania' },
    { label: 'Девичники и фотодни', href: '/services/foto-and-timbilding' },
  ] as const,

  footer: {
    brandLead:
      'Агентство креативных праздников. Семейный дуэт Снигиревых — 11 лет дарим радость взрослым и детям.',
    sectionServices: 'Услуги',
    sectionNav: 'Навигация',
    sectionContacts: 'Контакты',
    acceptingOrders: 'Принимаем заявки',
    bottomRight: 'Агентство креативных праздников',
  },

  contact: {
    phoneTel: '+79058620690',
    phoneDisplay: '+7 905 862-06-90',
    email: 'info@prazdnikiperm.ru',
    vkUrl: 'https://vk.com/duetsnigirevs',
    vkLabel: 'ВКонтакте',
    maxUrl: 'https://max.ru/',
    maxLabel: 'Max',
    city: 'г. Пермь',
  },

  cta: {
    order: 'Заказать',
    orderParty: 'Заказать праздник',
    writeVk: 'Написать ВКонтакте',
    writeMax: 'Написать в Max',
  },

  /** Текст для JSON-LD Organization (LocalBusiness). */
  organizationDescription:
    'Агентство креативных праздников в Перми. Дуэт Снигиревых: новогодние выезды, детские праздники, корпоративы, Масленица.',

  offerCatalogName: 'Услуги аниматоров',

  /** Подпись разработчика в футере (DayLab, без ФИО в UI). */
  developerCredit: {
    label: 'Разработка DayLab',
    url: 'https://t.me/prostp_proga',
  },
} as const
