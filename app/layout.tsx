import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { organizationSchema } from '@/lib/structured-data'
import { SITE_URL } from '@/lib/site'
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
  metadataBase: new URL(SITE_URL),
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
    url: SITE_URL,
    siteName: 'Дуэт Снигиревых',
    title: 'Дуэт Снигиревых - Аниматоры в Перми',
    description: 'Профессиональные аниматоры для детских праздников в Перми.',
    images: [
      {
        url: '/og-animators-perm.png',
        width: 1200,
        height: 630,
        alt: 'Дуэт Снигиревых - Аниматоры в Перми',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/duet_logo.png', type: 'image/png' },
    ],
    apple: '/duet_logo.png',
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
        <meta name="theme-color" content="#faf8f5" />
        <meta name="yandex-verification" content="43752140ac34fd9d" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
