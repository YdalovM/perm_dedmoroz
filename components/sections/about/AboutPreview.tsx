import Link from 'next/link'
import { aboutContent } from '@/content/about'

export default function AboutPreview() {
  return (
    <section className="section-lg section-atmosphere section-atmosphere-violet">
      <div className="container">
        <div className="mb-8 max-w-3xl">
          <p className="dl-text-neon-gold mb-4 text-sm font-medium uppercase tracking-wide text-[var(--dl-gold)]">
            О нас
          </p>
          <h2 className="mb-3 font-serif text-3xl font-medium text-stone-900 sm:text-4xl">
            {aboutContent.agency}
          </h2>
          <p className="text-pretty text-lg text-stone-500">{aboutContent.tagline}</p>
        </div>

        <h3 className="dl-text-neon-gold mb-5 font-sans text-lg font-semibold tracking-wide !text-[var(--dl-gold-bright)] sm:text-xl">
          {aboutContent.lovesTitle}
        </h3>
        <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
          {aboutContent.loves.map(item => (
            <li key={item.text} className="flex gap-2 text-sm leading-snug text-stone-500">
              <span className="shrink-0" aria-hidden>
                {item.emoji}
              </span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/about" className="btn btn-outline sm:min-w-[220px]">
            Читать историю
          </Link>
        </div>
      </div>
    </section>
  )
}
