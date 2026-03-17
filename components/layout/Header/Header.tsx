'use client'

import styles from './styles.module.scss'
import buttonStyles from '@/components/ui/Button/styles.module.scss'
import cn from 'classnames'
import Link from 'next/link'
import { useState } from 'react'
import { HeaderLink } from './ui/HeaderLink/HeaderLink'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.logo}>
          <h1>Дуэт Снигиревых</h1>
        </Link>

        <nav className={styles.desktopNav}>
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
            className={cn(buttonStyles.button, buttonStyles.primary, buttonStyles.md)}
          >
            Заказать
          </Link>
          <a
            href="tel:+79058620690"
            aria-label="Позвонить"
            className={cn(buttonStyles.button, buttonStyles.opacity, buttonStyles.md)}
          >
            Позвонить
          </a>
        </div>

        <button
          className={styles.mobileMenuButton}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Открыть меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {isMobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <nav>
              <ul>
                <li>
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                    Главная
                  </Link>
                </li>
                <li>
                  <Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>
                    Услуги
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" onClick={() => setIsMobileMenuOpen(false)}>
                    Галерея
                  </Link>
                </li>
                <li>
                  <Link href="/order" onClick={() => setIsMobileMenuOpen(false)}>
                    О нас
                  </Link>
                </li>
                <li>
                  <Link href="/contacts" onClick={() => setIsMobileMenuOpen(false)}>
                    Заказать праздник
                  </Link>
                </li>
              </ul>
              <a href="tel:+79058620690" className={styles.mobilePhone}>
                📞 +7 (905) 862-06-90
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
