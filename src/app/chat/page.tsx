'use client'
import { useState } from 'react'
import BottomNav from '@/components/BottomNav'

const QUICK_QUESTIONS = [
  { label: '🕐 営業時間', message: '営業時間を教えてください' },
  { label: '📍 返却場所', message: '返却場所はどこですか？' },
  { label: '🎒 オプション', message: 'オプション品について教えてください' },
  { label: '🛣️ 道路状況', message: '現在の道路状況を教えてください' },
]

type Message = { id: number; sender: 'customer' | 'staff'; text: string; time: string }

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'staff', text: 'こんにちは！美ら海TRIPレンタカーです🌺\nご質問やご要望がございましたらお気軽にどうぞ！', time: '14:00' },
  ])
  const [input, setInput] = useState('')

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const now = new Date()
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
    setMessages(prev => [...prev, { id: prev.length + 1, sender: 'customer', text: text.trim(), time }])
    setInput('')

    // 自動応答（デモ）
    setTimeout(() => {
      const autoReply = text.includes('営業時間') ? '営業時間は 8:00〜20:00 です！🕐'
        : text.includes('返却') ? '返却場所は当店（那覇市〇〇）になります。空港近くです！📍'
        : text.includes('オプション') ? 'オプション品は25種類ご用意しています🎒\n「発見」タブからご確認いただけます！'
        : text.includes('道路') ? '現在、国道58号線は順調に流れています🛣️\n高速道路も渋滞なしです！'
        : 'ありがとうございます！確認して折り返しご連絡しますね😊'
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        sender: 'staff',
        text: autoReply,
        time: `${now.getHours()}:${String(now.getMinutes() + 1).padStart(2, '0')}`,
      }])
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-[#FFF5E6] flex flex-col">
      <div className="bg-[#0ABAB5] text-white px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-lg">🌺</div>
        <div>
          <h1 className="text-sm font-bold">美ら海TRIP レンタカー</h1>
          <p className="text-xs opacity-80">オンライン</p>
        </div>
      </div>

      {/* メッセージエリア */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-40">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'customer' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
              msg.sender === 'customer'
                ? 'bg-[#0ABAB5] text-white rounded-br-sm'
                : 'bg-white text-gray-800 rounded-bl-sm shadow-sm'
            }`}>
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.sender === 'customer' ? 'text-white/60' : 'text-gray-400'}`}>{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* クイック質問 */}
      <div className="fixed bottom-20 left-0 right-0 px-4">
        <div className="max-w-lg mx-auto flex gap-2 overflow-x-auto pb-2">
          {QUICK_QUESTIONS.map(q => (
            <button key={q.label} onClick={() => sendMessage(q.message)} className="flex-shrink-0 bg-white text-xs font-bold text-gray-600 px-3 py-2 rounded-full shadow-sm border border-gray-100">
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* 入力欄 */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3">
        <div className="max-w-lg mx-auto flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="メッセージを入力..."
            className="flex-1 border border-gray-200 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-[#0ABAB5]"
          />
          <button onClick={() => sendMessage(input)} className="bg-[#0ABAB5] text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md">
            ▶
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
