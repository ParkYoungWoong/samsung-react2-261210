import Abc from './Abc'
import Xyz from './Xyz'
import { Suspense } from 'react'
import Loader from '@/components/Loader'

// http://localhost:3000/async
export default async function AsyncPage() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return (
    <>
      <h1>Async Page!</h1>
      <Suspense
        fallback={
          <Loader
            size={80}
            color="red"
          />
        }>
        <Abc />
      </Suspense>
      <Suspense
        fallback={
          <Loader
            size={60}
            color="yellowgreen"
          />
        }>
        <Xyz />
      </Suspense>
    </>
  )
}
