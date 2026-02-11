'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslation } from 'react-i18next'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()
  const { t, i18n } = useTranslation()

  const isZh = i18n.language === 'zh'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password,
      })

      if (result?.error) {
        setError(isZh ? '登录失败，请检查邮箱和密码' : 'Login failed. Please check your email and password.')
      } else {
        router.push('/')
        router.refresh()
      }
    } catch (err) {
      setError(isZh ? '发生错误，请重试' : 'An error occurred. Please try again.')
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 24 }}>{isZh ? '登录' : 'Login'}</h1>
      {error && <div style={{ color: 'red', marginBottom: 16, textAlign: 'center' }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
        <button
          type="submit"
          style={{
            padding: '10px',
            backgroundColor: '#d32f2f',
            color: 'white',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            fontSize: '16px',
            marginTop: 8
          }}
        >
          {isZh ? '登录' : 'Login'}
        </button>
      </form>
      <div style={{ marginTop: 16, textAlign: 'center' }}>
        {isZh ? '还没有账号？' : "Don't have an account?"}{' '}
        <Link href="/register" style={{ color: '#d32f2f' }}>
          {isZh ? '立即注册' : 'Register now'}
        </Link>
      </div>
    </div>
  )
}
