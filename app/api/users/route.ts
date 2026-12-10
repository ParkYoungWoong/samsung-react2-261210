// GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
// curl http://localhost:3000/api/users?abc=123 -X POST -d '{ "email": "neo@heropy.dev" }'

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const { email } = await request.json()
  const { searchParams } = request.nextUrl
  const abc = searchParams.get('abc')

  return NextResponse.json({
    name: '박영웅',
    age: 85,
    emails: ['thesecon@gmail.com', email],
    abc
  })
}

// export async function OPTIONS() {

// }
