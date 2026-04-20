'use client'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'
import { SPOT_CATEGORIES, AREAS } from '@/lib/constants'

const DEMO_SPOTS = [
  { id: '1', name: '美ら海水族館', category: 'activity', area: 'north', desc: '世界最大級の水槽で沖縄の海を体感', hours: '8:30〜18:30', fee: '大人2,180円', image: '🐠', tags: ['定番', '雨の日OK'] },
  { id: '2', name: '古宇利島', category: 'beach', area: 'north', desc: '古宇利大橋を渡って絶景ビーチへ', hours: '自由', fee: '無料', image: '🏝️', tags: ['絶景', 'ドライブ'] },
  { id: '3', name: '万座毛', category: 'view', area: 'central', desc: '象の鼻のような断崖絶壁の景勝地', hours: '8:00〜日没', fee: '100円', image: '🌊', tags: ['絶景', '夕日'] },
  { id: '4', name: '国際通り', category: 'food', area: 'south', desc: '沖縄グルメとお土産の定番ストリート', hours: '各店舗', fee: '—', image: '🍽️', tags: ['グルメ', 'ショッピング'] },
  { id: '5', name: '瀬底島ビーチ', category: 'beach', area: 'north', desc: '透明度抜群の天然ビーチ', hours: '9:00〜17:00', fee: '無料', image: '🏖️', tags: ['ビーチ', '穴場'] },
  { id: '6', name: '備瀬のフクギ並木', category: 'nature', area: 'north', desc: '2万本のフクギが作るトンネル', hours: '自由', fee: '無料', image: '🌿', tags: ['パワースポット', '写真映え'] },
  { id: '7', name: 'ガンガラーの谷', category: 'nature', area: 'south', desc: '太古の鍾乳洞が崩れてできた谷間', hours: 'ツアー制', fee: '2,500円', image: '🌳', tags: ['冒険', '予約制'] },
  { id: '8', name: '首里城公園', category: 'culture', area: 'south', desc: '琉球王国の歴史を感じる世界遺産', hours: '8:00〜19:30', fee: '400円', image: '🏯', tags: ['世界遺産', '歴史'] },
]

export default function DiscoverPage() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [areaFilter, setAreaFilter] = useState('all')

  const filtered = DEMO_SPOTS.filter(s => {
    if (categoryFilter !== 'all' && s.category !== categoryFilter) return false
    if (areaFilter !== 'all' && s.area !== areaFilter) return false
    return true
  })

  return (
    <main className="min-h-screen bg-[#FFF5E6]">
      <div className="wave-header bg-gradient-to-br from-[#0ABAB5] to-[#088F8C] text-white px-6 pt-12 pb-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold">🔍 スポット発見</h1>
          <p className="text-sm opacity-80">沖縄の魅力的なスポットを探そう</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4">
        {/* カテゴリフィルター */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {SPOT_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  categoryFilter === cat.id
                    ? 'bg-[#0ABAB5] text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
            {AREAS.map(area => (
              <button
                key={area.id}
                onClick={() => setAreaFilter(area.id)}
                className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  areaFilter === area.id
                    ? 'bg-[#FFB347] text-white'
                    : 'bg-gray-50 text-gray-500'
                }`}
              >
                {area.label}
              </button>
            ))}
          </div>
        </div>

        {/* スポット一覧 */}
        <div className="space-y-3 mb-6">
          {filtered.map(spot => (
            <div key={spot.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex gap-3">
                <div className="w-14 h-14 bg-[#FFF5E6] rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {spot.image}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-gray-800 mb-0.5">{spot.name}</h3>
                  <p className="text-xs text-gray-500 mb-1.5 line-clamp-1">{spot.desc}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>🕐 {spot.hours}</span>
                    <span>💰 {spot.fee}</span>
                  </div>
                  <div className="flex gap-1 mt-1.5">
                    {spot.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-[#0ABAB510] text-[#0ABAB5] px-2 py-0.5 rounded-full font-bold">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-3xl mb-2">🏝️</p>
              <p className="text-sm font-bold">該当するスポットがありません</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
