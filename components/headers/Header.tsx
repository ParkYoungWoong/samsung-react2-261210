import Nav from './Nav'
import { getSession, signOut } from '@/lib/auth'

export default async function Header() {
  const session = await getSession()

  return (
    <header>
      <Nav />
      {session && (
        <>
          <span>
            <span>{session.user.name}</span>
            <span>{session.user.photo}</span>
          </span>
          <form action={signOut}>
            <button type="submit">로그아웃</button>
          </form>
        </>
      )}
    </header>
  )
}
