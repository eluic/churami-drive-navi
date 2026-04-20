'use client'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'
import { OPTION_CATEGORIES } from '@/lib/constants'

const OPTION_ITEMS = [
  { id: '1', name: 'クーラーBOX', category: 'cooling', price: 1500, desc: '大容量20L。ビーチやBBQに最適' },
  { id: '2', name: '保冷タンブラー', category: 'cooling', price: 500, desc: '真空断熱で長時間冷たさキープ' },
  { id: '3', name: '冷感ポンチョ', category: 'cooling', price: 800, desc: '水に濡らすだけでひんやり' },
  { id: '4', name: 'チャイルドシート', category: 'baby', price: 2000, desc: '新生児〜6歳対応' },
  { id: '5', name: 'ベビーカー', category: 'baby', price: 1500, desc: '折りたたみ式。観光地巡りに' },
  { id: '6', name: 'ポータブルシャワー', category: 'outdoor', price: 1000, desc: 'ビーチ後の砂落としに' },
  { id: '7', name: 'レジャーシート', category: 'outdoor', price: 500, desc: '大判サイズ。ピクニックに' },
  { id: '8', name: 'ポップアップテント', category: 'outdoor', price: 1500, desc: 'ワンタッチで日よけ完成' },
  { id: '9', name: 'GoPro', category: 'gadget', price: 3000, desc: '水中撮影もOK。思い出を4Kで' },
  { id: '10', name: '翻訳機', category: 'gadget', price: 1500, desc: '72言語対応。外国人ゲストに' },
  { id: '11', name: 'Wi-Fiルーター', category: 'gadget', price: 1000, desc: 'ドライブ中も快適ネット' },
  { id: '12', name: 'Gゼロクッション', category: 'car', price: 800, desc: '長距離ドライブの疲れを軽減' },
]

export default function OptionsPage() {
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [cart, setCart] = useState<string[]>([])

  const filtered = OPTION_ITEMS.filter(item =>
    categoryFilter === 'all' || item.category === categoryFilter
  )

  const toggleCart = (id: string) => {
    setCart(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const cartItems = OPTION_ITEMS.filter(item => cart.includes(item.id))
  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className="min-h-screen bg-[#FFF5E6]">
      <div className="wave-header bg-gradient-to-br from-[#FF6B6B] to-[#FFB347] text-white px-6 pt-12 pb-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold">🎒 オプション品レンタル</h1>
          <p className="text-sm opacity-80">ドライブをもっと快適に</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4">
        {/* カテゴリフィルター */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          {OPTION_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                categoryFilter === cat.id
                  ? 'bg-[#FF6B6B] text-white'
                  : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* アイテム一覧 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {filtered.map(item => {
            const inCart = cart.includes(item.id)
            return (
              <div key={item.id} className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-colors ${inCart ? 'border-[#FF6B6B]' : 'border-transparent'}`}>
                <h3 className="font-bold text-sm text-gray-800 mb-1">{item.name}</h3>
                <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.desc}</p>
                <p className="text-base font-bold text-[#FF6B6B] mb-2">¥{item.price.toLocaleString()}</p>
                <button
                  onClick={() => toggleCart(item.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                    inCart
                      ? 'bg-gray-100 text-gray-500'
                      : 'bg-[#FF6B6B] text-white'
                  }`}
                >
                  {inCart ? '✓ カートから外す' : '＋ カートに追加'}
                </button>
              </div>
            )
          })}
        </div>

        {/* カート */}
        {cart.length > 0 && (
          <div className="fixed bottom-20 left-0 right-0 px-4">
            <div className="max-w-lg mx-auto bg-[#FF6B6B] text-white rounded-2xl p-4 shadow-lg flex items-center justify-between">
              <div>
                <p className="text-xs opacity-80">{cart.length}品目選択中</p>
                <p className="text-lg font-bold">¥{subtotal.toLocaleString()}</p>
              </div>
              <button className="bg-white text-[#FF6B6B] font-bold px-6 py-2.5 rounded-xl text-sm">
                注文する →
              </button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </main>
  )
}
