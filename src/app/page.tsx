'use client'
import { useState } from 'react'
import Link from 'next/link'
import BottomNav from '@/components/BottomNav'
import { COURSE_TYPES } from '@/lib/constants'

const PRESET_COURSES = [
  { id: 1, name: '美ら海水族館コース', type: 'classic' as const, duration: 360, distance: 85, spots: 5, desc: '定番の北部ドライブ。水族館・古宇利島・備瀬のフクギ並木' },
  { id: 2, name: '絶景ビーチ巡り', type: 'scenic' as const, duration: 300, distance: 60, spots: 4, desc: '瀬底島・エメラルドビーチ・瀬長島を制覇' },
  { id: 3, name: '沖縄グルメ旅', type: 'gourmet' as const, duration: 240, distance: 40, spots: 5, desc: 'ソーキそば・タコライス・ブルーシール巡り' },
  { id: 4, name: 'ファミリー安心コース', type: 'family' as const, duration: 300, distance: 50, spots: 4, desc: '子連れに優しいスポットを厳選' },
]

export default function HomePage() {
  const [from] = useState('')
  const [to] = useState('')

  return (
    <main className="min-h-screen bg-[#FFF5E6]">
      {/* ヘッダー */}
      <div className="wave-header bg-gradient-to-br from-[#0ABAB5] to-[#088F8C] text-white px-6 pt-12 pb-10">
        <div className="max-w-lg mx-auto">
          <p className="text-xs font-bold tracking-widest opacity-70 mb-1">CHURA-UMI TRIP</p>
          <h1 className="text-2xl font-bold mb-1">🌺 ドライブナビ</h1>
          <p className="text-sm opacity-80">沖縄の魅力を、あなたのペースで。</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4">
        {/* 検索カード */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-6">
          <h2 className="font-bold text-sm text-gray-700 mb-3">🚗 ドライブコースを探す</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 font-bold">出発地</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white mt-1 focus:outline-none focus:border-[#0ABAB5]" defaultValue="">
                <option value="">選択してください</option>
                <option>那覇空港</option>
                <option>美ら海水族館</option>
                <option>国際通り</option>
                <option>北谷アメリカンビレッジ</option>
                <option>万座毛</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 font-bold">目的地</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white mt-1 focus:outline-none focus:border-[#0ABAB5]" defaultValue="">
                <option value="">選択してください</option>
                <option>美ら海水族館</option>
                <option>古宇利島</option>
                <option>瀬底島</option>
                <option>万座毛</option>
                <option>斎場御嶽</option>
              </select>
            </div>
            <button className="w-full bg-[#0ABAB5] text-white font-bold py-3 rounded-xl text-sm shadow-md hover:bg-[#099E9A] transition-colors">
              🔍 コースを検索
            </button>
          </div>
        </div>

        {/* おすすめコース */}
        <h2 className="font-bold text-base text-gray-800 mb-3">✨ おすすめドライブコース</h2>
        <div className="space-y-3 mb-6">
          {PRESET_COURSES.map((course) => {
            const typeInfo = COURSE_TYPES.find(t => t.id === course.type)
            return (
              <Link key={course.id} href={`/course/${course.id}`} className="block">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${typeInfo?.color}20`, color: typeInfo?.color }}>
                          {typeInfo?.emoji} {typeInfo?.label}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-gray-800">{course.name}</h3>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{course.desc}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>⏱ 約{Math.round(course.duration / 60)}時間</span>
                    <span>📍 {course.spots}スポット</span>
                    <span>🚗 {course.distance}km</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* オプション品バナー */}
        <Link href="/options" className="block mb-6">
          <div className="bg-gradient-to-r from-[#FF6B6B] to-[#FFB347] rounded-2xl p-5 text-white shadow-md">
            <h3 className="font-bold text-base mb-1">🎒 オプション品レンタル</h3>
            <p className="text-xs opacity-90">クーラーBOX・ベビーカー・GoProなど25品目</p>
            <p className="text-xs mt-2 font-bold opacity-80">リピーター様は10%OFF →</p>
          </div>
        </Link>
      </div>

      <BottomNav />
    </main>
  )
}
