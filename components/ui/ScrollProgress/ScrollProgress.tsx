'use client'

import { useEffect, useState } from 'react'
import styles from './styles.module.scss'

export default function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0)

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollPx = document.documentElement.scrollTop
            const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight
            const scrolled = scrollPx / winHeightPx
            setScrollProgress(scrolled)
        }

        window.addEventListener('scroll', updateScrollProgress)
        return () => window.removeEventListener('scroll', updateScrollProgress)
    }, [])

    return (
        <div className={styles.scrollProgress}>
            <div
                className={styles.progressBar}
                style={{ transform: `scaleX(${scrollProgress})` }}
            />
        </div>
    )
}