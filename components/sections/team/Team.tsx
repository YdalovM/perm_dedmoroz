'use client'

import styles from './styles.module.scss'

export default function Team() {
  return (
    <section className={styles.team}>
      <div className={styles.container}>
        {/* Статистика */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>1000+</div>
            <div className={styles.statLabel}>Счастливых праздников</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>5.0</div>
            <div className={styles.statLabel}>Средний рейтинг</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>10</div>
            <div className={styles.statLabel}>Лет опыта</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>15+</div>
            <div className={styles.statLabel}>Уникальных программ</div>
          </div>
        </div>

        {/* Наша история */}
        <div className={styles.storySection}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>Наша история</h2>
            <div className={styles.storyText}>
              <p>
                Все началось с простой мечты — дарить детям настоящую радость.
                В 2014 году мы провели свой первый праздник, и с тех пор каждое
                мероприятие стало для нас особенным.
              </p>
              <p>
                За годы работы мы собрали уникальную коллекцию костюмов,
                разработали авторские программы и создали команду профессионалов,
                которые искренне любят свое дело.
              </p>
            </div>
          </div>
          <div className={styles.storyImage}>
            <div className={styles.imagePlaceholder}>
              <div className={styles.imageContent}>
                <span className={styles.imageText}>Фото команды</span>
              </div>
            </div>
          </div>
        </div>

        {/* Что нас отличает */}
        <div className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>Что нас отличает</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3>Авторские программы</h3>
              <p>Каждая программа разработана нами с учетом возраста детей и особенностей мероприятия</p>
            </div>
            <div className={styles.featureCard}>
              <h3>Профессиональные костюмы</h3>
              <p>Качественные костюмы от известных производителей, регулярно обновляемые и ухоженные</p>
            </div>
            <div className={styles.featureCard}>
              <h3>Живое общение</h3>
              <p>Никаких заученных текстов — мы импровизируем и адаптируемся под каждую аудиторию</p>
            </div>
            <div className={styles.featureCard}>
              <h3>Индивидуальный подход</h3>
              <p>Учитываем все пожелания и особенности, создавая уникальный праздник для каждого клиента</p>
            </div>
          </div>
        </div>

        {/* Команда */}
        <div className={styles.teamSection}>
          <h2 className={styles.sectionTitle}>Познакомьтесь с нами</h2>
          <div className={styles.teamGrid}>
            <div className={styles.memberCard}>
              <div className={styles.memberPhoto}>
                <div className={styles.photoPlaceholder}>
                  <span className={styles.photoText}>АС</span>
                </div>
              </div>
              <div className={styles.memberInfo}>
                <h3>Александр Снигирев</h3>
                <p className={styles.memberRole}>Ведущий аниматор, Дед Мороз</p>
                <p className={styles.memberDescription}>
                  10 лет опыта в событийной сфере. Специализируется на новогодних программах
                  и корпоративных мероприятиях. Умеет найти подход к любой аудитории.
                </p>
              </div>
            </div>
            <div className={styles.memberCard}>
              <div className={styles.memberPhoto}>
                <div className={styles.photoPlaceholder}>
                  <span className={styles.photoText}>ЕС</span>
                </div>
              </div>
              <div className={styles.memberInfo}>
                <h3>Елена Снигирева</h3>
                <p className={styles.memberRole}>Ведущий аниматор, Снегурочка</p>
                <p className={styles.memberDescription}>
                  Педагог по образованию с опытом работы с детьми разных возрастов.
                  Создает теплую атмосферу и находит общий язык с самыми застенчивыми детьми.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Контакты */}
        <div className={styles.contactSection}>
          <div className={styles.contactCard}>
            <h2>Готовы создать незабываемый праздник?</h2>
            <p>Свяжитесь с нами любым удобным способом</p>
            <div className={styles.contactMethods}>
              <a href="tel:+79058620690" className={styles.contactMethod}>
                <div>
                  <div className={styles.contactLabel}>Телефон</div>
                  <div className={styles.contactValue}>+7 (905) 862-06-90</div>
                </div>
              </a>
              <a href="https://vk.com/duetsnigirevs" className={styles.contactMethod} target="_blank" rel="noopener noreferrer">
                <div>
                  <div className={styles.contactLabel}>ВКонтакте</div>
                  <div className={styles.contactValue}>duetsnigirevs</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Минималистичный индикатор прокрутки */}
        <div className={styles.scrollIndicator} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className={styles.scrollLine}></div>
          <span className={styles.scrollText}>Вернуться наверх</span>
        </div>
      </div>
    </section>
  )
}
