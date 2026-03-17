import Divider from '@/components/ui/Divider/Divider'
import styles from './styles.module.scss'

export default function Footer() {
  return (
    <>
      <Divider />
      <footer className={styles.footer}>
        <div className={styles.footer__container}>
          <div className={styles.footerMain}>
            <div className={styles.brandSection}>
              <div className={styles.logoSection}>
                <div className={styles.logoCircle}>
                  <span className={styles.logoText}>ДС</span>
                </div>
                <div className={styles.logoInfo}>
                  <h3>Дуэт Снигиревых</h3>
                  <p>Профессиональные аниматоры</p>
                </div>
              </div>
              <p className={styles.brandDescription}>
                Уже 11 лет мы создаем незабываемые праздники для детей и взрослых в Перми. Каждое
                мероприятие — это уникальная история, наполненная радостью и волшебством.
              </p>
            </div>

            <div className={styles.contactSection}>
              <h4>Связаться с нами</h4>
              <div className={styles.contactMethods}>
                <a href="tel:+79058620690" className={styles.contactMethod}>
                  <span className={styles.contactIcon}>📞</span>
                  <div className={styles.contactInfo}>
                    <div className={styles.contactLabel}>Телефон</div>
                    <div className={styles.contactValue}>+7 (905) 862-06-90</div>
                  </div>
                </a>
                <a
                  href="https://vk.com/duetsnigirevs"
                  className={styles.contactMethod}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles.contactIcon}>💬</span>
                  <div className={styles.contactInfo}>
                    <div className={styles.contactLabel}>ВКонтакте</div>
                    <div className={styles.contactValue}>duetsnigirevs</div>
                  </div>
                </a>
              </div>
            </div>

            <div className={styles.servicesSection}>
              <h4>Наши услуги</h4>
              <div className={styles.servicesList}>
                <div className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>🎄</span>
                  <span>Новогодние программы</span>
                </div>
                <div className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>🎂</span>
                  <span>Дни рождения</span>
                </div>
                <div className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>🏢</span>
                  <span>Корпоративы</span>
                </div>
                <div className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>🎭</span>
                  <span>Тематические праздники</span>
                </div>
                <div className={styles.serviceItem}>
                  <span className={styles.serviceIcon}>🎪</span>
                  <span>Выпускные</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.copyright}>© 2024 Дуэт Снигиревых. Все права защищены.</div>
            <div className={styles.socialLinks}>
              <a
                href="https://vk.com/duetsnigirevs"
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.socialIcon}>📱</span>
              </a>
              <a href="tel:+79058620690" className={styles.socialLink}>
                <span className={styles.socialIcon}>📞</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
