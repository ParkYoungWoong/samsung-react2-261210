import { redirect } from 'next/navigation'
import { clearSessionToken } from '@/lib/auth'

export async function GET() {
  await clearSessionToken()
  redirect('/signin')
}
