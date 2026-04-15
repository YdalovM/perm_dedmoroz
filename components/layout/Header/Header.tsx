'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { siteContent } from '@/content/site'

const { navLinks, shortName, contact, cta } = siteContent

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-[var(--dl-header-border)] transition-all duration-300 ${
        isScrolled
          ? 'header-shell-scrolled dl-header-neon'
          : 'header-shell'
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-tight text-[var(--dl-gold-bright)] dl-text-neon-gold-bright"
          onClick={() => setIsOpen(false)}
        >
          {shortName}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 hover:text-stone-950 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${contact.phoneTel}`}
            className="inline-flex items-center rounded-full bg-[var(--dl-accent)] px-4 py-2.5 text-sm font-medium text-white shadow-[0_2px_14px_rgba(198,40,40,0.38)] transition hover:bg-[var(--dl-accent-hover)]"
          >
            {contact.phoneDisplay}
          </a>
          <Link href="/contacts" className="btn btn-outline text-sm py-2.5 px-5 min-h-0">
            {cta.order}
          </Link>
        </div>

        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isOpen}
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`block w-6 h-0.5 bg-stone-600 transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-stone-600 transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-stone-600 transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>
      </div>

      <div
        className={`fixed inset-0 top-20 bg-[var(--dl-page)] transition-all duration-300 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav className="container py-8">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className={`transform transition-all duration-300 ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: isOpen ? `${index * 50}ms` : '0ms' }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-2xl font-serif text-stone-800 border-b border-[var(--dl-border)] hover:text-[var(--dl-gold-bright)] transition-colors dl-hover-neon-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div
            className={`mt-8 transform transition-all duration-300 ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: isOpen ? '250ms' : '0ms' }}
          >
            <a
              href={`tel:${contact.phoneTel}`}
              className="mb-4 inline-flex w-full items-center justify-center rounded-full bg-[var(--dl-accent)] px-4 py-3 text-lg font-medium text-white"
            >
              {contact.phoneDisplay}
            </a>
            <Link
              href="/contacts"
              onClick={() => setIsOpen(false)}
              className="btn btn-outline w-full"
            >
              {cta.orderParty}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
