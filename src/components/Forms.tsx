'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { askAI } from '@/lib/api'

// Forms Assistant component
// 表格助手组件
export default function Forms() {
  const { t, i18n } = useTranslation()
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Handle form submission to AI
  // 处理提交给 AI 的表格
  const handleSubmit = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    setResult('')
    try {
      // Construct a prompt specifically for forms
      // 构建专门用于表格的提示词
      const prompt = `Please help translate and explain the following form/contract content. 
      If it's a form, explain how to fill it out. 
      If it's a contract, highlight key terms and potential risks.
      Content:
      ${text}`
      
      // Select model based on language / 根据语言选择模型
      // Simplified to use unified model
      const reply = await askAI('', prompt, (i18n.language as 'zh'|'en'))
      setResult(reply)
    } catch (e: any) {
      setError(e.message || String(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: '24px auto', background: 'rgba(255,255,255,0.9)', borderRadius: 8 }}>
      <h1>{t('forms.title')}</h1>
      <p>{t('forms.desc')}</p>
      <textarea 
        value={text} 
        onChange={e=>setText(e.target.value)} 
        placeholder={t('forms.input_placeholder')!} 
        style={{ width: '100%', minHeight: 180, marginBottom: 16, padding: 8 }} 
      />
      
      <button 
        onClick={handleSubmit} 
        disabled={loading || !text.trim()}
        style={{ 
          backgroundColor: '#d32f2f', 
          color: 'white', 
          padding: '10px 20px', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: loading || !text.trim() ? 'not-allowed' : 'pointer',
          opacity: loading || !text.trim() ? 0.7 : 1,
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        {loading ? 'Processing...' : t('forms.submit') || 'Submit for AI Analysis'}
      </button>

      {error && (
        <div style={{ marginTop: 16, color: 'red', padding: 12, border: '1px solid red', borderRadius: 4 }}>
          {error}
        </div>
      )}

      {result && (
        <div style={{ marginTop: 24, padding: 16, background: '#f5f5f5', borderRadius: 8, whiteSpace: 'pre-wrap' }}>
          <h3>Analysis Result:</h3>
          {result}
        </div>
      )}
    </div>
  )
}
