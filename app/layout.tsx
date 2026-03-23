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
    default: 'Агентство праздников Дуэт Снигирёвых | Детские праздники в Перми',
    template: '%s | Дуэт Снигирёвых',
  },
  description:
    'Семейный дуэт Снигирёвых — 11 лет в топе детских праздников. Дед Мороз и Снегурочка, Масленица, выпускные, неоновое шоу. Программы для школ, детских садов, выезды на дом.',
  keywords: [
    'аниматоры Пермь',
    'детские праздники Пермь',
    'дед мороз Пермь',
    'снегурочка Пермь',
    'масленица Пермь',
    'выпускной детский сад',
    'неоновое шоу',
    'дуэт снигирёвых',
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
    siteName: 'Агентство праздников Дуэт Снигирёвых',
    title: 'Дуэт Снигирёвых — 11 лет дарим радость детям и взрослым',
    description: 'Семейный дуэт Снигирёвых. Программы для школ, детских садов, выезды на дом. От сказки у елки до Масленицы и выпускных.',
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
        <link rel="icon" href="/duet_logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/duet_logo.png" />
        <meta name="theme-color" content="#faf8f5" />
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
