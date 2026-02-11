'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { askAI } from '@/lib/api'

// Floating Chat Widget component
// 悬浮聊天窗口组件
export default function ChatWidget() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  // Default model selection removed as we now use a single unified model
  // 默认模型选择已移除，因为现在使用单一统一模型
  const [messages, setMessages] = useState<{role:'user'|'assistant', content:string}[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  // Send message to AI
  // 发送消息给 AI
  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg: { role: 'user' | 'assistant'; content: string } = { role: 'user', content: input }
    setMessages(m => [...m, userMsg])
    setInput('')
    setLoading(true)
    setError(null)
    try {
      // Pass empty string as provider, askAI will ignore it and use the unified model
      // 传递空字符串作为提供者，askAI 将忽略它并使用统一模型
      const reply = await askAI('', userMsg.content, (i18n.language as 'zh'|'en'))
      setMessages(m => [...m, { role:'assistant', content: reply }])
    } catch (e: any) {
      setError(e.message || String(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 100 }}>
      {!open && (
        <button onClick={() => setOpen(true)} style={{ padding: '10px 14px', borderRadius: 999 }}>{t('chat.open')}</button>
      )}
      {open && (
        <div style={{ width: 360, height: 520, background: '#fff', border: '1px solid #ddd', borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8, borderBottom: '1px solid #eee' }}>
            <strong style={{ flex: 1, color: '#1976d2' }}>AI Assistant</strong>
            <button onClick={() => setOpen(false)} style={{ marginLeft: 'auto', background: 'transparent', color: '#999', padding: '0 8px' }}>×</button>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: 8 }}>
            {messages.map((m, idx) => (
              <div key={idx} style={{ margin: '8px 0' }}>
                <div style={{ fontSize: 12, color: '#666' }}>{m.role}</div>
                <div>{m.content}</div>
              </div>
            ))}
            {loading && <div>Loading...</div>}
            {error && <div style={{ color: 'red' }}>{error}</div>}
          </div>
          <div style={{ borderTop: '1px solid #eee', padding: 8, display: 'flex', gap: 8 }}>
            <input value={input} onChange={e=>setInput(e.target.value)} style={{ flex: 1 }} />
            <button onClick={sendMessage} disabled={loading}>Send</button>
          </div>
        </div>
      )}
    </div>
  )
}
