'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'
import ReCAPTCHA from 'react-google-recaptcha'

export default function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const recaptchaRef = useRef<ReCAPTCHA>(null)
  const router = useRouter()
  const { i18n } = useTranslation()

  const isZh = i18n.language === 'zh'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const token = recaptchaRef.current?.getValue()
    if (!token) {
      setError(isZh ? '请完成验证码' : 'Please complete the reCAPTCHA')
      setLoading(false)
      return
    }
    
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, captchaToken: token }),
      })

      if (res.ok) {
        // Registration successful, redirect to login
        router.push('/login')
      } else {
        const data = await res.json()
        setError(data.error || (isZh ? '注册失败' : 'Registration failed'))
        recaptchaRef.current?.reset() // Reset captcha on error
      }
    } catch (err) {
      setError(isZh ? '发生错误，请重试' : 'An error occurred. Please try again.')
      recaptchaRef.current?.reset()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 24, color: '#1976d2' }}>{isZh ? '注册' : 'Register'}</h1>
      {error && <div style={{ color: 'red', marginBottom: 16, textAlign: 'center' }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 8 }}>{isZh ? '昵称' : 'Name'}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 8 }}>{isZh ? '邮箱' : 'Email'}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: 8 }}>{isZh ? '密码' : 'Password'}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', borderRadius: 4, border: '1px solid #ddd' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', margin: '10px 0' }}>
          {/* Test Site Key: 6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI */}
          {/* Replace with process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY in production */}
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
            hl={isZh ? 'zh-CN' : 'en'}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            marginTop: 8,
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? (isZh ? '注册中...' : 'Registering...') : (isZh ? '注册' : 'Register')}
        </button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        {isZh ? '已有账号？' : "Already have an account?"}{' '}
        <Link href="/login" style={{ color: '#1976d2' }}>
          {isZh ? '直接登录' : 'Login here'}
        </Link>
      </div>
    </div>
  )
}
