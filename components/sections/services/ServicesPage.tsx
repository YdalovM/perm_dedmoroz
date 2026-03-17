import styles from './styles.module.scss'
import ServiceCardPage from './ui/ServiceCardPage'
import { SERVICES_CARD } from './const'
import { Divider } from '@/components/ui'

export default function ServicesPage() {
    return (
        <>
            <Divider />
            <div className={styles.servicesPage}>
                <div className={styles.container}>
                    {/* Добавляем баннер с заглушкой */}
                    <div className={styles.heroBanner}>
                        <div className={styles.bannerImage}>
                            <div className={styles.bannerPlaceholder}>
                                <div className={styles.bannerPlaceholderContent}>
                                    <div className={styles.bannerIcon}>🎭</div>
                                    <div className={styles.bannerPlaceholderText}>
                                        <h1>Наши программы</h1>
                                        <p className={styles.bannerDescription}>
                                            Выберите идеальную программу для вашего праздника.
                                            Каждое представление создано с душой и адаптируется под возраст детей и ваши пожелания.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.programsGrid}>
                        {SERVICES_CARD.map(card => (
                            <ServiceCardPage key={card.title} {...card} />
                        ))}
                    </div>

                    <div className={styles.additionalInfo}>
                        <div className={styles.infoCard}>
                            <h3>🎭 Профессиональные костюмы</h3>
                            <p>Все костюмы сшиты на заказ, регулярно обновляются и соответствуют образам персонажей</p>
                        </div>
                        <div className={styles.infoCard}>
                            <h3>🎪 Гибкие программы</h3>
                            <p>Любую программу можно адаптировать под возраст детей и продолжительность праздника</p>
                        </div>
                        <div className={styles.infoCard}>
                            <h3>🏆 Опыт 10+ лет</h3>
                            <p>За годы работы мы провели более 1000 праздников и знаем, как сделать их незабываемыми</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}