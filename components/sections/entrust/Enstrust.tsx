import Divider from '@/components/ui/Divider/Divider'
import styles from './styles.module.scss'
import EnstrustCard from './ui/EnstrustCard'

export default function Enstrust() {
  return (
    <>
      <Divider />
      <div className={styles.enstrust}>
        <div className={styles.container}>
          <h3>Почему мы</h3>
          <h2>Доверьте праздник профессионалам</h2>
          <div className={styles.enstrust__list}>
            <EnstrustCard />
            <EnstrustCard />
            <EnstrustCard />
            <EnstrustCard />
          </div>
        </div>
      </div>
    </>
  )
}
