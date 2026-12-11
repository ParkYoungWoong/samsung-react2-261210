import './globals.css'
import { Noto_Sans_KR } from 'next/font/google'
import type { Metadata } from 'next'
import { QueryProvider } from '@/providers/query'

const noto = Noto_Sans_KR({
  display: 'swap',
  weight: ['400', '700']
})

export const metadata: Metadata = {
  // title: '삼성전자 React 심화 과정', // <title>
  title: {
    template: '%s | 삼성전자 React 심화 과정',
    default: '삼성전자 React 심화 과정'
  },
  description: '삼성전자 React 심화 과정에 대한 설명입니다.',
  // Open Graph Protocol
  openGraph: {
    type: 'website',
    siteName: '사이트 이름',
    title: '페이지 이름',
    description: '',
    images: ''
  },
  // Twitter Cards
  twitter: {
    card: 'summary',
    site: '',
    title: '',
    description: '',
    images: ''
  }
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="ko"
      className={`antialiased ${noto.className}`}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}
