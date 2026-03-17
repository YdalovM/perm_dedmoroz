import styles from './styles.module.scss'

export default function EnstrustCard() {
  return (
    <div className={styles.card}>
      <div className={styles.card__logo}>🎭</div>
      <h4>11 лет опыта</h4>
      <span>Более 1000 праздников за плечами</span>
    </div>
  )
}
