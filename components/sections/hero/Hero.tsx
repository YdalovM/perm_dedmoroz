import React from 'react'
import Link from 'next/link'
import styles from './styles.module.scss'
import { Button } from '@/components/ui'

const Hero: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            ⭐ №1 аниматоры в Перми
          </div>

          <h1 className={styles.title}>
            Дуэт Снигиревых
            <span className={styles.subtitle}>Королевская Масленица</span>
          </h1>

          <p className={styles.description}>
            Создаем незабываемые праздники с русским колоритом!
            Дед Мороз и Снегурочка, тематические программы,
            детские дни рождения и корпоративы в Перми.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.icon}>🎭</span>
              <span>Профессиональные костюмы</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🎪</span>
              <span>Интерактивные программы</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🏆</span>
              <span>1000+ довольных клиентов</span>
            </div>
          </div>

          <div className={styles.actions}>
            <Link href="/contacts">
              <Button className={styles.primaryButton}>
                Заказать праздник
              </Button>
            </Link>

            <a href="tel:+79058620690" className={styles.phoneButton}>
              <span className={styles.phoneIcon}>📞</span>
              <div>
                <div className={styles.phoneLabel}>Звоните прямо сейчас</div>
                <div className={styles.phoneNumber}>+7 (905) 862-06-90</div>
              </div>
            </a>
          </div>

          <div className={styles.socialProof}>
            <div className={styles.rating}>
              <span className={styles.stars}>⭐⭐⭐⭐⭐</span>
              <span>5.0 на основе 50+ отзывов</span>
            </div>
            <a
              href="https://vk.com/duetsnigirevs"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.vkLink}
            >
              Смотреть отзывы ВКонтакте
            </a>
          </div>
        </div>

        <div className={styles.imageSection}>
          <div className={styles.photoGallery}>
            <div className={styles.mainPhoto}>
              <img
                src="/album/photo7.jpg"
                alt="Дед Мороз и Снегурочка - профессиональные костюмы"
                className={styles.mainPhotoImage}
              />
              <div className={styles.photoOverlay}>
                <div className={styles.photoText}>
                  <div className={styles.photoTitle}>Дед Мороз и Снегурочка</div>
                  <div className={styles.photoSubtitle}>Профессиональные костюмы</div>
                </div>
              </div>
            </div>

            <div className={styles.smallPhotos}>
              <div className={styles.smallPhoto}>
                <img
                  src="/album/photo5.jpg"
                  alt="Детский праздник с белым медведем"
                  className={styles.smallPhotoImage}
                />
                <div className={styles.smallPhotoOverlay}>
                  <div className={styles.smallPhotoText}>Детский праздник</div>
                </div>
              </div>

              <div className={styles.smallPhoto}>
                <img
                  src="/album/photo2.jpg"
                  alt="Масленичная программа в русском костюме"
                  className={styles.smallPhotoImage}
                />
                <div className={styles.smallPhotoOverlay}>
                  <div className={styles.smallPhotoText}>Масленица</div>
                </div>
              </div>

              <div className={styles.smallPhoto}>
                <img
                  src="/album/photo3.jpg"
                  alt="Новогоднее поздравление со Снегурочкой"
                  className={styles.smallPhotoImage}
                />
                <div className={styles.smallPhotoOverlay}>
                  <div className={styles.smallPhotoText}>Новогодняя программа</div>
                </div>
              </div>
            </div>

            <div className={styles.galleryFooter}>
              <div className={styles.galleryStats}>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>500+</span>
                  <span className={styles.statLabel}>Праздников</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statNumber}>15</span>
                  <span className={styles.statLabel}>Костюмов</span>
                </div>
              </div>
              <div className={styles.galleryLink}>
                <a href="/gallery" className={styles.viewAllLink}>
                  Смотреть все фото →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
        <span>Листайте вниз</span>
      </div>
    </section>
  )
}

export default Hero
