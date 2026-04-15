import type { Metadata } from 'next'
import { siteContent } from '@/content/site'
import { getSiteUrl } from '@/lib/site'

/**
 * Open Graph + Twitter Card из тех же title/description, что в странице (сегмент title — до шаблона «| …»).
 */
export function buildSocialMetadata(opts: {
  titleSegment: string
  description: string
  /** Путь без домена: '/', '/about', … */
  path: '/' | '/about' | '/contacts' | '/services' | '/gallery'
}): Pick<Metadata, 'openGraph' | 'twitter'> {
  const siteUrl = getSiteUrl()
  const fullTitle = `${opts.titleSegment} | ${siteContent.shortName}`
  const url = opts.path === '/' ? `${siteUrl}/` : `${siteUrl}${opts.path}`

  return {
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url,
      siteName: siteContent.shortName,
      locale: 'ru_RU',
      type: 'website',
      images: [
        {
          url: siteContent.ogImage,
          width: siteContent.ogImageWidth,
          height: siteContent.ogImageHeight,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: opts.description,
      images: [siteContent.ogImage],
    },
  }
}
