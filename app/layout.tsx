import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { organizationSchema } from '@/lib/structured-data'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://prazdnikiperm.ru'),
  title: {
    default: 'Дуэт Снигиревых - Аниматоры в Перми | Детские праздники',
    template: '%s | Дуэт Снигиревых',
  },
  description:
    'Профессиональные аниматоры в Перми. Дед Мороз и Снегурочка, детские дни рождения, корпоративы, тематические программы. 11 лет опыта, 1000+ праздников.',
  keywords: [
    'аниматоры Пермь',
    'детские праздники Пермь',
    'дед мороз Пермь',
    'снегурочка Пермь',
    'день рождения ребенка',
    'корпоратив Пермь',
    'дуэт снигиревых',
  ],
  authors: [{ name: 'Дуэт Снигиревых' }],
  creator: 'Дуэт Снигиревых',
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
    siteName: 'Дуэт Снигиревых',
    title: 'Дуэт Снигиревых - Аниматоры в Перми',
    description: 'Профессиональные аниматоры для детских праздников в Перми.',
    images: [
      {
        url: '/og-animators-perm.jpg',
        width: 1200,
        height: 630,
        alt: 'Дуэт Снигиревых - Аниматоры в Перми',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1a1215" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
