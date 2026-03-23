export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Агентство праздников Дуэт Снигирёвых',
  alternateName: 'Дуэт Снигирёвых',
  description:
    'Семейный дуэт Снигирёвых — 11 лет в топе детских праздников. Дед Мороз и Снегурочка, Масленица, выпускные, неоновое шоу. Программы для школ, детских садов по всему краю.',
  url: 'https://prazdnikiperm.ru',
  telephone: '+79058620690',
  email: 'info@dedmoroz-perm.ru',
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
    name: 'Услуги агентства праздников',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Дед Мороз и Снегурочка',
          description:
            'Выездные программы как к детям, так и к взрослым. От сказки у елки до корпоративов',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Масленичные гуляния',
          description: 'Авторские сценарии с народными играми на сплочение коллектива',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Выпускные и квесты',
          description: 'Квесты, игротеки, муз.программы для школьников и детских садов',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Неоновое шоу',
          description: 'Лазер, неон, дым-машина, неоновый грим и интерактивная фотозона',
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
    name: 'Агентство праздников Дуэт Снигирёвых',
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
