import styles from './pageStyles.module.scss'
import { ISercicesCard } from '../types'
import Link from 'next/link'

// Функция для получения иконки по названию услуги
const getServiceIcon = (title: string) => {
    if (title.includes('Экспресс')) return '⚡'
    if (title.includes('сказку')) return '🏰'
    if (title.includes('мишка')) return '🐻'
    if (title.includes('Масленичные')) return '🥞'
    if (title.includes('день рождения')) return '🎂'
    if (title.includes('Неоновая')) return '💫'
    return '🎭' // По умолчанию
}

export default function ServiceCardPage({ logo_path, price, title, subtitle }: ISercicesCard) {
    const serviceIcon = getServiceIcon(title)

    return (
        <div className={styles.serviceCard}>
            <div className={styles.cardHeader}>
                <div className={styles.serviceIcon}>
                    {serviceIcon}
                </div>
            </div>
            <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDescription}>{subtitle}</p>
                <div className={styles.cardFooter}>
                    <span className={styles.cardPrice}>{price}</span>
                    <Link href="/contacts" className={styles.orderButton}>
                        Заказать
                    </Link>
                </div>
            </div>
        </div>
    )
}