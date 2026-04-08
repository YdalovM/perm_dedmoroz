import Link from 'next/link'

export interface IHeaderLinkProps {
  text: string
  path: string
}

export const HeaderLink = ({ text, path }: IHeaderLinkProps) => {
  return (
    <li className="list-none cursor-pointer">
      <Link
        href={path}
        className="text-sm text-stone-500 hover:text-stone-900 transition-colors font-medium"
      >
        {text}
      </Link>
    </li>
  )
}
