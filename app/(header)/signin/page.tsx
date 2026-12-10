'use client'
import { signIn, testFn } from '@/serverActions/auth'

export default function SignInPage() {
  return (
    <>
      <form action={signIn}>
        <input
          type="text"
          name="id"
        />
        <input
          type="password"
          name="pw"
        />
        <button type="submit">로그인</button>
      </form>
      <button onClick={() => testFn()}>Click Me!</button>
    </>
  )
}
