'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import styles from './styles.module.scss'

interface PageTransitionProps {
    children: React.ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
    const [isTransitioning, setIsTransitioning] = useState(false)
    const [displayChildren, setDisplayChildren] = useState(children)
    const pathname = usePathname()

    useEffect(() => {
        setIsTransitioning(true)

        const timer = setTimeout(() => {
            setDisplayChildren(children)
            setIsTransitioning(false)
        }, 150) // Сократили время до 150ms

        return () => clearTimeout(timer)
    }, [pathname, children])

    return (
        <div className={styles.pageTransition}>
            {/* Быстрый элегантный переход */}
            <div className={`${styles.transitionOverlay} ${isTransitioning ? styles.active : ''}`}>
                <div className={styles.transitionEffect}></div>
            </div>

            {/* Контент страницы */}
            <div className={`${styles.pageContent} ${isTransitioning ? styles.transitioning : ''}`}>
                {displayChildren}
            </div>
        </div>
    )
}