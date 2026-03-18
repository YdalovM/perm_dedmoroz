import type { Metadata } from 'next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { organizationSchema } from '@/lib/structured-data'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://prazdnikiperm.ru'),
  title: {
    default: 'Дуэт Снигиревых - Аниматоры в Перми №1 | Детские праздники и шоу-программы',
    template: '%s | Дуэт Снигиревых - Аниматоры Пермь',
  },
  description:
    'Лучшие аниматоры в Перми! Дуэт Снигиревых проводит незабываемые детские праздники, дни рождения, корпоративы. Дед Мороз и Снегурочка, тематические программы. Заказать: 89058620690',
  keywords: [
    'аниматоры Пермь',
    'детские праздники Пермь',
    'дед мороз Пермь',
    'снегурочка Пермь',
    'день рождения ребенка',
    'корпоратив Пермь',
    'шоу программы',
    'детская анимация',
    'праздник на дом',
    'организация праздников',
    'дуэт снигиревых',
    'аниматор на заказ',
  ],
  authors: [{ name: 'Дуэт Снигиревых' }],
  creator: 'Дуэт Снигиревых',
  publisher: 'Дуэт Снигиревых - Аниматоры Пермь',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://prazdnikiperm.ru',
    siteName: 'Дуэт Снигиревых - Аниматоры Пермь',
    title: 'Дуэт Снигиревых - Лучшие аниматоры в Перми',
    description:
      'Незабываемые детские праздники от профессиональных аниматоров. Дед Мороз, Снегурочка, тематические программы в Перми.',
    images: [
      {
        url: '/og-animators-perm.jpg',
        width: 1200,
        height: 630,
        alt: 'Дуэт Снигиревых - Аниматоры в Перми',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Дуэт Снигиревых - Аниматоры Пермь',
    description: 'Лучшие детские праздники и анимационные программы в Перми',
    images: ['/og-animators-perm.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="icon" href="/duet_logo.png" type="image/png" />
        <link rel="icon" href="/duet_logo.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/duet_logo.png" sizes="16x16" type="image/png" />
        <link rel="apple-touch-icon" href="/duet_logo.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/duet_logo.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a1215" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
