'use client'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'

export default function MyPage() {
  // MVP: QRコード未スキャン状態
  const isLoggedIn = false

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-[#FFF5E6] flex flex-col items-center justify-center px-6">
        <div className="text-center">
          <div className="text-6xl mb-4">🚗</div>
          <h2 className="font-bold text-lg text-gray-800 mb-2">マイページ</h2>
          <p className="text-sm text-gray-500 mb-6">QRコードをスキャンして<br />レンタル情報を確認しましょう</p>
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-4">
            <div className="w-32 h-32 bg-gray-100 rounded-xl mx-auto flex items-center justify-center text-4xl">
              📷
            </div>
            <p className="text-xs text-gray-400 mt-3">QRコードをスキャン</p>
          </div>
          <p className="text-xs text-gray-400">※ レンタル開始時にお渡しするQRコードが必要です</p>
        </div>
        <BottomNav />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#FFF5E6] pb-20">
      <div className="wave-header bg-gradient-to-br from-[#0ABAB5] to-[#088F8C] text-white px-6 pt-12 pb-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold">👤 マイページ</h1>
        </div>
      </div>
      <div className="max-w-lg mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">レンタル情報がここに表示されます</p>
        </div>
      </div>
      <BottomNav />
    </main>
  )
}
