import Link from 'next/link'
import styles from './styles.module.scss'

export interface IHeaderLinkProps {
  text: string
  path: string
}

export const HeaderLink = ({ text, path }: IHeaderLinkProps) => {
  return (
    <li className={styles.header__item}>
      <Link href={path}>{text}</Link>
    </li>
  )
}
