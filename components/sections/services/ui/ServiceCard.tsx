import styles from './styles.module.scss'
import cn from 'classnames'
import { ISercicesCard } from '../types'
import Link from 'next/link'

export default function ServicesCard({ logo_path, price, title, subtitle }: ISercicesCard) {
  return (
    <div className={styles.services__card}>
      {/* <div className={styles.visual}>🎅</div> */}
      <div className={cn(styles.logo)}>
        <img className={styles.logo__img} src={logo_path} alt="logo" />
      </div>
      <div className={styles.services__card__content}>
        <div>
          <h3 className={styles.programa}>{title}</h3>
          <span className={styles.descript}>{subtitle}</span>
        </div>
        <hr className={styles.divider} />
        <div className={styles.price__pay}>
          <span className={styles.price}>{price}</span>
          <Link href="/contacts" className={styles.orderButton}>
            Заказать
          </Link>
        </div>
      </div>
    </div>
  )
}
