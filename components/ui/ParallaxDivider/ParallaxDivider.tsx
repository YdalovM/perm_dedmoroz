'use client'

import { useEffect, useRef } from 'react'
import styles from './styles.module.scss'

interface ParallaxDividerProps {
    variant?: 'dots' | 'line' | 'wave'
}

export default function ParallaxDivider({ variant = 'line' }: ParallaxDividerProps) {
    const dividerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleScroll = () => {
            if (!dividerRef.current) return

            const rect = dividerRef.current.getBoundingClientRect()
            const scrolled = window.pageYOffset
            const rate = scrolled * -0.02 // Совсем тонкий эффект

            // Применяем параллакс эффект
            dividerRef.current.style.transform = `translateY(${rate}px)`
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div
            ref={dividerRef}
            className={`${styles.parallaxDivider} ${styles[variant]}`}
        >
            <div className={styles.content}>
                {variant === 'dots' && (
                    <div className={styles.dots}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                )}
                {variant === 'line' && <div className={styles.line} />}
                {variant === 'wave' && (
                    <svg className={styles.wave} viewBox="0 0 100 20" preserveAspectRatio="none">
                        <defs>
                            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <path d="M0,10 Q25,0 50,10 T100,10" stroke="currentColor" fill="none" strokeWidth="2" />
                    </svg>
                )}
            </div>
        </div>
    )
}