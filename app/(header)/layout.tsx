import { Suspense } from 'react'
import Header from '@/components/Header'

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
