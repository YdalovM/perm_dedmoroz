import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'

const SITE_NAME = 'Дуэт Снигиревых'
const OG_IMAGE = '/og-animators-perm.png' as const

/**
 * Open Graph + Twitter Card из тех же title/description, что в странице (сегмент title — до шаблона «| Дуэт Снигиревых»).
 */
export function buildSocialMetadata(opts: {
  titleSegment: string
  description: string
  /** Путь без домена: '/', '/about', … */
  path: '/' | '/about' | '/contacts' | '/services' | '/gallery'
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const fullTitle = `${opts.titleSegment} | ${SITE_NAME}`
  const url = opts.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${opts.path}`

  return {
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url,
      siteName: SITE_NAME,
      locale: 'ru_RU',
      type: 'website',
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: opts.description,
      images: [OG_IMAGE],
    },
  }
}
