import styles from './styles.module.scss'
import ServicesCard from './ui/ServiceCard'
import { SERVICES_CARD } from './const'
import { Divider } from '@/components/ui'
import Link from 'next/link'

export default function Services() {
  // Показываем только первые 3 услуги на главной
  const featuredServices = SERVICES_CARD.slice(0, 3)

  return (
    <>
      <Divider />
      <div className={styles.services}>
        <div className={styles.container}>
          <h3>Наши программы</h3>
          <h2>Выберите своё волшебство</h2>
          <span>
            Каждая программа — это уникальное представление,
            <br />
            созданное с любовью
          </span>

          <div className={styles.services__list}>
            {featuredServices.map(card => (
              <ServicesCard key={card.title} {...card} />
            ))}
          </div>

          <div className={styles.viewAllContainer}>
            <Link href="/services" className={styles.viewAllButton}>
              Смотреть все программы →
            </Link>
            <p className={styles.viewAllText}>
              Еще {SERVICES_CARD.length - 3} программ в каталоге
            </p>
          </div>
        </div>
      </div>
    </>
  )
}