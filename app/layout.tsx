import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { YandexMetrika } from '@/components/analytics/YandexMetrika'
import { siteContent } from '@/content/site'
import { getOrganizationSchema } from '@/lib/structured-data'
import { getSiteUrl } from '@/lib/site'
import './globals.css'

const siteUrl = getSiteUrl()

/** Яндекс.Вебмастер: метатег `yandex-verification` (как в med_calcul). */
const yandexVerification =
  process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? '43752140ac34fd9d'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteContent.title.default,
    template: siteContent.title.template,
  },
  description: siteContent.description,
  keywords: [...siteContent.keywords],
  authors: [...siteContent.authors],
  creator: siteContent.creator,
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
    url: siteUrl,
    siteName: siteContent.shortName,
    title: siteContent.openGraph.title,
    description: siteContent.openGraph.description,
    images: [
      {
        url: siteContent.ogImage,
        width: siteContent.ogImageWidth,
        height: siteContent.ogImageHeight,
        alt: siteContent.openGraph.title,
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
  verification: {
    yandex: yandexVerification,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <body className={`${inter.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationSchema()),
          }}
        />
        <YandexMetrika />
        {children}
      </body>
    </html>
  )
}
