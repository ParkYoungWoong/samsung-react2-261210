import { Suspense } from 'react'
import Header from '@/components/headers/Header'

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      {children}
    </>
  )
}
