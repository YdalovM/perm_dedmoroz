'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './styles.module.scss'

interface SectionDividerProps {
    variant?: 'dots' | 'line' | 'wave'
}

export default function SectionDivider({ variant = 'line' }: SectionDividerProps) {
    const [isVisible, setIsVisible] = useState(false)
    const dividerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.5 }
        )

        if (dividerRef.current) {
            observer.observe(dividerRef.current)
        }

        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={dividerRef}
            className={`${styles.sectionDivider} ${styles[variant]} ${isVisible ? styles.visible : ''}`}
        >
            {/* Золотая линия для всех вариантов как базовый элемент */}
            <div className={styles.goldLine} />

            {/* Мерцающие точки поверх неровного фона */}
            <div className={styles.sparkles} />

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
    )
}