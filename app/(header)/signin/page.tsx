'use client'
import { signIn } from '@/serverActions/auth'

// http://localhost:3000/signin?redirectTo=/movies/tt4116284
export default function SignInPage() {
  return (
    <>
      <form action={signIn}>
        <input
          type="hidden"
          name="redirectTo"
          value={123}
        />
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
    </>
  )
}
