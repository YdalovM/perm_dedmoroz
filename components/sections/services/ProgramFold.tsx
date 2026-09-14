'use client'

import { useState } from 'react'
import type { ServiceProgram } from '@/content/service-pages'

export function ProgramFold({ item }: { item: ServiceProgram }) {
  const paragraphs = item.paragraphs?.length ? item.paragraphs : null
  const [open, setOpen] = useState(Boolean(item.defaultOpen))

  return (
    <details
      className="dl-program-fold dl-glass-card-gold"
      open={open}
      onToggle={(event) => {
        const next = event.currentTarget.open
        if (next !== open) setOpen(next)
      }}
    >
      <summary className="dl-program-fold__summary">
        <span className="min-w-0 flex-1">
          <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500">
            {item.duration ?? 'Программа'}
          </span>
          <h3 className="font-serif text-xl font-medium text-stone-900">{item.title}</h3>
        </span>
        {item.summaryPrice ? (
          <span className="shrink-0 self-center font-serif text-base text-[var(--dl-gold-bright)]">
            {item.summaryPrice}
          </span>
        ) : null}
        <span className="dl-program-acc__chevron" aria-hidden />
      </summary>
      <div className="dl-program-fold__body">
        <p className="text-sm leading-relaxed text-stone-500">{item.description}</p>
        {paragraphs
          ? paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-stone-500">
                {paragraph}
              </p>
            ))
          : null}
        {item.bullets?.length ? (
          <ul className="mt-4 space-y-2">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-stone-600">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--dl-gold)]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {item.closing ? (
          <p className="mt-4 text-sm leading-relaxed text-stone-500">{item.closing}</p>
        ) : null}
        {item.prices?.length ? (
          <ul className="mt-5 divide-y divide-[var(--dl-border)] border-t border-[var(--dl-border)]">
            {item.prices.map((row) => (
              <li
                key={`${row.period}-${row.amount}`}
                className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="text-sm text-stone-500">{row.period}</span>
                <span className="shrink-0 font-serif text-base text-[var(--dl-gold-bright)]">
                  {row.amount}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {item.notes?.length ? (
          <div className="mt-4 space-y-2">
            {item.notes.map((note) => (
              <p key={note} className="text-sm leading-relaxed text-stone-500">
                {note}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </details>
  )
}
