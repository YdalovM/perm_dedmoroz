'use client'

import styles from './styles.module.scss'
import buttonStyles from '@/components/ui/Button/styles.module.scss'
import cn from 'classnames'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { HeaderLink } from './ui/HeaderLink/HeaderLink'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Close mobile menu when clicking outside or on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (isMobileMenuOpen && !target.closest(`.${styles.header}`)) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape)
      document.addEventListener('click', handleClickOutside)
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('click', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.logo} onClick={closeMobileMenu}>
          <h1>Дуэт Снигиревых</h1>
        </Link>

        <nav className={styles.desktopNav} aria-label="Основная навигация">
          <ul className={styles.header__navList}>
            <HeaderLink text="Главная" path="/" />
            <HeaderLink text="Услуги" path="/services" />
            <HeaderLink text="Галерея" path="/gallery" />
            <HeaderLink text="О нас" path="/order" />
            <HeaderLink text="Контакты" path="/contacts" />
          </ul>
        </nav>

        <div className={styles.headerActions}>
          <Link
            href="/contacts"
            className={cn(
              buttonStyles.button,
              buttonStyles.primary,
              buttonStyles.md,
              styles.actionButton
            )}
            onClick={closeMobileMenu}
          >
            Заказать
          </Link>
          <a
            href="tel:+79058620690"
            aria-label="Позвонить по телефону +7 (905) 862-06-90"
            className={cn(
              buttonStyles.button,
              buttonStyles.opacity,
              buttonStyles.md,
              styles.actionButton,
              styles.phoneButton
            )}
          >
            <span className={styles.phoneIcon} aria-hidden="true">📞</span>
            <span className={styles.phoneText}>Позвонить</span>
          </a>
        </div>

        <button
          className={cn(styles.mobileMenuButton,
            isMobileMenuOpen ? styles.mobileMenuButtonOpen : ''
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          className={cn(styles.mobileMenu,
            isMobileMenuOpen ? styles.mobileMenuOpen : ''
          )}
          id="mobile-menu"
          role="navigation"
          aria-label="Мобильная навигация"
        >
          <div className={styles.mobileMenuOverlay} onClick={closeMobileMenu} />
          <div className={styles.mobileMenuContent}>
            <nav>
              <ul role="list">
                <li role="listitem">
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className={styles.mobileMenuLink}
                  >
                    Главная
                  </Link>
                </li>
                <li role="listitem">
                  <Link
                    href="/services"
                    onClick={closeMobileMenu}
                    className={styles.mobileMenuLink}
                  >
                    Услуги
                  </Link>
                </li>
                <li role="listitem">
                  <Link
                    href="/gallery"
                    onClick={closeMobileMenu}
                    className={styles.mobileMenuLink}
                  >
                    Галерея
                  </Link>
                </li>
                <li role="listitem">
                  <Link
                    href="/order"
                    onClick={closeMobileMenu}
                    className={styles.mobileMenuLink}
                  >
                    О нас
                  </Link>
                </li>
                <li role="listitem">
                  <Link
                    href="/contacts"
                    onClick={closeMobileMenu}
                    className={styles.mobileMenuLink}
                  >
                    Заказать праздник
                  </Link>
                </li>
              </ul>
              <a
                href="tel:+79058620690"
                className={styles.mobilePhone}
                aria-label="Позвонить по телефону +7 (905) 862-06-90"
                onClick={closeMobileMenu}
              >
                📞 +7 (905) 862-06-90
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
