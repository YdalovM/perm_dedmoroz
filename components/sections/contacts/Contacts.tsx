import styles from './styles.module.scss'

export default function Contacts() {
  return (
    <div className={styles.contacts}>
      <div className={styles.container}>
        <div className={styles.aboutSection}>
          <div className={styles.aboutCard}>
            <div className={styles.cardHeader}>
              <div className={styles.logoSection}>
                <div className={styles.logoCircle}>
                  <span className={styles.logoText}>ДС</span>
                </div>
                <div className={styles.logoInfo}>
                  <h2>Дуэт Снигиревых</h2>
                  <p>Профессиональные аниматоры</p>
                </div>
              </div>
            </div>

            <div className={styles.cardContent}>
              <p className={styles.aboutText}>
                Создаем незабываемые праздники с душой и любовью к детям в Перми уже 10 лет
              </p>

              <div className={styles.quickStats}>
                <div className={styles.quickStat}>
                  <span className={styles.statIcon}>🎭</span>
                  <div>
                    <span className={styles.statNumber}>15</span>
                    <span className={styles.statLabel}>костюмов</span>
                  </div>
                </div>
                <div className={styles.quickStat}>
                  <span className={styles.statIcon}>🎉</span>
                  <div>
                    <span className={styles.statNumber}>1000+</span>
                    <span className={styles.statLabel}>праздников</span>
                  </div>
                </div>
                <div className={styles.quickStat}>
                  <span className={styles.statIcon}>⭐</span>
                  <div>
                    <span className={styles.statNumber}>5.0</span>
                    <span className={styles.statLabel}>рейтинг</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bookingSection}>
          <div className={styles.bookingCard}>
            <div className={styles.urgencyBadge}>
              <span className={styles.urgencyIcon}>⚠️</span>
              <span>Бронируйте заранее!</span>
            </div>

            <h1>Количество выездов ограничено</h1>

            <div className={styles.periodWarning}>
              <span className={styles.warningIcon}>🎄</span>
              <p>
                Особенно в период с <strong>25 декабря по 31 декабря</strong>
              </p>
            </div>

            <div className={styles.managerInfo}>
              <h3>Наш менеджер уточнит:</h3>
              <div className={styles.checkList}>
                <div className={styles.checkItem}>
                  <span className={styles.checkIcon}>📅</span>
                  <span>Дата и время визита</span>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.checkIcon}>👶</span>
                  <span>Возраст и количество детей</span>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.checkIcon}>📍</span>
                  <span>Адрес проведения</span>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.checkIcon}>🎪</span>
                  <span>Программа и длительность</span>
                </div>
                <div className={styles.checkItem}>
                  <span className={styles.checkIcon}>✨</span>
                  <span>Особые пожелания</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
