'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/movies', label: 'Movies' },
  { href: '/async', label: 'Async' },
  { href: '/parallel', label: 'Parallel' },
  { href: '/stores', label: 'Stores' },
  { href: '/map', label: 'Map' },
  { href: '/signin', label: 'Sign In' }
]

export default function Nav() {
  const pathname = usePathname() // '/', '/about'
  return (
    <nav>
      {/* <Link href="/">Home</Link>
        <Link href="/about">About</Link> */}
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          prefetch={true}
          className={`${pathname === link.href ? 'bg-red-500 text-white' : ''} px-2 py-1`}>
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
