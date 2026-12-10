import './globals.css'
import Header from '@/components/Header'
import { Suspense } from 'react'

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ko"
      className="antialiased">
      <body>
        <Suspense>
          <Header />
        </Suspense>
        {children}
      </body>
    </html>
  )
}
