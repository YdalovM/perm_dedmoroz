import Link from 'next/link'
import { BreadcrumbJsonLd, type BreadcrumbJsonLdItem } from './BreadcrumbJsonLd'

export type { BreadcrumbJsonLdItem as BreadcrumbItem } from './BreadcrumbJsonLd'

type Props = {
  items: BreadcrumbJsonLdItem[]
}

/**
 * Видимые хлебные крошки + JSON-LD `BreadcrumbList` (один источник данных).
 * На новых внутренних страницах - передавайте цепочку от главной.
 */
export function Breadcrumbs({ items }: Props) {
  if (items.length === 0) return null

  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav aria-label="Хлебные крошки" className="min-w-0">
        <div className="container py-2">
          <ol className="m-0 flex min-w-0 list-none flex-wrap items-center gap-x-1.5 gap-y-1 p-0 text-xs text-[var(--dl-fg-subtle)]">
            {items.map((item, i) => {
              const isLast = i === items.length - 1
              const key = `${item.path}:${item.name}`
              return (
                <li key={key} className="flex min-w-0 max-w-full items-center gap-1.5">
                  {i > 0 ? (
                    <span aria-hidden className="select-none opacity-70">
                      /
                    </span>
                  ) : null}
                  {isLast ? (
                    <span
                      className="min-w-0 max-w-full break-words text-[var(--dl-fg-muted)]"
                      aria-current="page"
                    >
                      {item.name}
                    </span>
                  ) : (
                    <Link
                      href={item.path}
                      className="min-w-0 break-words transition-colors hover:text-[var(--dl-fg-muted)]"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </nav>
    </>
  )
}
