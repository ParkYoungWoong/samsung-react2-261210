import Nav from './Nav'
import { getSession, signOut } from '@/lib/auth'
import Image from 'next/image'
export default async function Header() {
  const session = await getSession()

  return (
    <header className="flex gap-2">
      <Nav />
      {session && (
        <>
          <span className="flex">
            <span>{session.user.name}</span>
            <Image
              src={session.user.photo || ''}
              alt={session.user.name}
              width={40}
              height={40}
              unoptimized
            />
          </span>
          <form action={signOut}>
            <button type="submit">로그아웃</button>
          </form>
        </>
      )}
    </header>
  )
}
