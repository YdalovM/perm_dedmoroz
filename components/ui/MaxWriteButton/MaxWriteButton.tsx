'use client'

import { useState, type MouseEvent } from 'react'
import { siteContent } from '@/content/site'

const { contact, cta } = siteContent

type MaxWriteButtonProps = {
  variant?: 'card' | 'button' | 'link' | 'inline'
  className?: string
}

function MaxIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 3c-4.97 0-9 3.58-9 8 0 2.4 1.2 4.55 3.1 6.02L5.2 20.4c-.18.5.32.98.82.76l3.28-1.4c.86.2 1.76.32 2.7.32 4.97 0 9-3.58 9-8s-4.03-8-9-8z" />
    </svg>
  )
}

export function MaxWriteButton({ variant = 'button', className = '' }: MaxWriteButtonProps) {
  const [copied, setCopied] = useState(false)

  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()

    try {
      await navigator.clipboard.writeText(contact.phoneTel)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 4000)
    } catch {
      setCopied(false)
    }

    window.open(contact.maxUrl, '_blank', 'noopener,noreferrer')
  }

  if (variant === 'card') {
    return (
      <a
        href={contact.maxUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`mb-6 flex items-center gap-4 rounded-xl bg-[var(--dl-muted)] p-4 transition-colors hover:bg-stone-300 ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5B4BFF]">
          <MaxIcon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm text-stone-500">
            {copied ? 'Номер скопирован — вставьте его в поиск Max' : 'Напишите в Max'}
          </p>
          <p className="font-medium text-stone-900">{contact.phoneDisplay}</p>
          {!copied && (
            <p className="text-xs text-stone-500">Нажмите — номер скопируется, в Max найдите по нему</p>
          )}
        </div>
      </a>
    )
  }

  if (variant === 'link') {
    return (
      <a
        href={contact.maxUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 text-sm text-[var(--dl-fg-muted)] transition-colors hover:text-[var(--dl-gold-bright)] dl-hover-neon-gold ${className}`}
      >
        <MaxIcon className="h-5 w-5" />
        {copied ? 'Номер скопирован' : cta.writeMax}
      </a>
    )
  }

  if (variant === 'inline') {
    return (
      <a
        href={contact.maxUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`text-[var(--dl-gold)] dl-text-neon-gold hover:underline ${className}`}
      >
        {copied ? 'Номер скопирован — вставьте в поиск Max' : cta.writeMax}
      </a>
    )
  }

  return (
    <a
      href={contact.maxUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`btn btn-outline ${className}`}
    >
      {copied ? 'Номер скопирован' : cta.writeMax}
    </a>
  )
}
