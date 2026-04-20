import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP } from 'next/font/google'
import './globals.css'

const noto = Noto_Sans_JP({ subsets: ['latin'], weight: ['300', '400', '500', '700'] })

export const metadata: Metadata = {
  title: '美ら海TRIP ドライブナビ | 沖縄観光ガイド',
  description: 'レンタカーで巡る沖縄観光ガイド。ドライブコース提案・観光スポット検索・オプション品レンタル',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0ABAB5',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className={`${noto.className} bg-[#FFF5E6] text-gray-800 antialiased`}>
        {children}
      </body>
    </html>
  )
}
