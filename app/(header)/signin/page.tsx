import { signIn } from '@/serverActions/auth'

// http://localhost:3000/signin?redirectTo=/movies/tt4116284
// http://localhost:3000/signin?redirectTo=/stores/71
export default async function SignInPage({
  searchParams
}: PageProps<'/signin'>) {
  const { redirectTo } = await searchParams

  return (
    <>
      <h1>{redirectTo}</h1>
      <form action={signIn}>
        <input
          type="hidden"
          name="redirectTo"
          value={String(redirectTo || '/')}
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
