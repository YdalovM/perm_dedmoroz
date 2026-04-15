import { breadcrumbSchema } from '@/lib/structured-data'
import { getSiteUrl } from '@/lib/site'

export type BreadcrumbJsonLdItem = {
  name: string
  /** Путь как в навигации: `'/'`, `'/about'`, … */
  path: string
}

function toAbsoluteUrl(siteBase: string, path: string): string {
  const base = siteBase.replace(/\/$/, '')
  if (path === '/') return `${base}/`
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p}`
}

/**
 * JSON-LD `BreadcrumbList` для SEO. Для видимых крошек + SEO используйте `Breadcrumbs`
 * (`components/seo/Breadcrumbs.tsx`) — один массив `items` на оба варианта.
 */
export function BreadcrumbJsonLd({ items }: { items: BreadcrumbJsonLdItem[] }) {
  const siteUrl = getSiteUrl()
  const withAbsoluteUrls = items.map((it) => ({
    name: it.name,
    url: toAbsoluteUrl(siteUrl, it.path),
  }))
  const jsonLd = breadcrumbSchema(withAbsoluteUrls)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}
