import { SITE_URL } from '@/lib/site'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Дуэт Снигиревых',
  alternateName: 'Королевская Масленица',
  description:
    'Профессиональные аниматоры в Перми. Детские праздники, корпоративы, новогодние программы с Дедом Морозом и Снегурочкой.',
  url: SITE_URL,
  telephone: '+79058620690',
  email: 'info@prazdnikiperm.ru',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Пермь',
    addressRegion: 'Пермский край',
    addressCountry: 'RU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 58.0105,
    longitude: 56.2502,
  },
  openingHours: 'Mo-Su 09:00-21:00',
  priceRange: '3000-15000 RUB',
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 58.0105,
      longitude: 56.2502,
    },
    geoRadius: '50000',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Услуги аниматоров',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Детский день рождения',
          description:
            'Анимационная программа для детского дня рождения с играми, конкурсами и подарками',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Новогодняя программа',
          description: 'Дед Мороз и Снегурочка на дом с новогодней программой и подарками',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Корпоративные мероприятия',
          description: 'Организация корпоративных праздников и тимбилдингов',
        },
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '50',
    bestRating: '5',
    worstRating: '1',
  },
  sameAs: ['https://vk.com/duetsnigirevs'],
}

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const serviceSchema = (service: {
  name: string
  description: string
  price?: string
  duration?: string
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.name,
  description: service.description,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Дуэт Снигиревых',
  },
  areaServed: {
    '@type': 'City',
    name: 'Пермь',
  },
  offers: {
    '@type': 'Offer',
    price: service.price,
    priceCurrency: 'RUB',
    availability: 'https://schema.org/InStock',
  },
})
