import { PropsWithChildren } from 'react'
import Header from '../Header/Header'
import { Footer } from '@/components/sections'
import { PageTransition } from '@/components/ui'
import styles from './styles.module.scss'

export interface IPageLayout extends PropsWithChildren {
  className?: string
}

export function PageLayout({ children, className = '' }: IPageLayout) {
  return (
    <main className={className}>
      <Header />
      <PageTransition>
        <div className={styles.main__container}>
          {children}
          <Footer />
        </div>
      </PageTransition>
    </main>
  )
}
