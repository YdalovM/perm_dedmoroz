import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Script from 'next/script'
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
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=108560536', 'ym');

            ym(108560536, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>
      </head>
      <body className={`${inter.className} antialiased`}>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/108560536"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
            />
          </div>
        </noscript>
        {children}
      </body>
    </html>
  )
}
