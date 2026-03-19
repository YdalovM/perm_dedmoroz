import { PropsWithChildren } from 'react'
import Header from '../Header/Header'
import Footer from '../footer/Footer'

export interface IPageLayout extends PropsWithChildren {
  className?: string
}

export function PageLayout({ children, className = '' }: IPageLayout) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
