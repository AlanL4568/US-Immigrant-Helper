'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'

// Header component with navigation and language toggle
// 头部组件，包含导航和语言切换
export default function Header() {
  const { t, i18n } = useTranslation()
  const { data: session } = useSession()

  // Toggle language between Chinese and English
  // 在中文和英文之间切换语言
  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')
  }

  return (
    <header style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '12px 20px', borderBottom: '1px solid #bbdefb', position: 'sticky', top: 0, background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(5px)', zIndex: 10 }}>
      {/* Auth buttons moved to left as requested */}
      {/* 应要求将认证按钮移至左侧 */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginRight: 10 }}>
        {session ? (
          <>
            <span style={{ fontSize: '0.9em', color: '#1565c0' }}>
              {session.user?.name || session.user?.email}
            </span>
            <button 
              onClick={() => signOut()}
              style={{ fontSize: '0.9em', padding: '4px 10px', background: '#e3f2fd', color: '#1565c0', border: '1px solid #bbdefb' }}
            >
              {i18n.language === 'zh' ? '退出' : 'Sign Out'}
            </button>
          </>
        ) : (
          <>
            <Link href="/login">
              <button style={{ fontSize: '0.9em', padding: '4px 10px', background: '#e3f2fd', color: '#1565c0', border: '1px solid #bbdefb' }}>
                {i18n.language === 'zh' ? '登录' : 'Login'}
              </button>
            </Link>
            <Link href="/register">
              <button style={{ fontSize: '0.9em', padding: '4px 10px', backgroundColor: '#1976d2', color: '#fff' }}>
                {i18n.language === 'zh' ? '注册' : 'Register'}
              </button>
            </Link>
          </>
        )}
      </div>

      <div style={{ fontWeight: 700, color: '#1976d2' }}>{t('appName')}</div>
      <nav style={{ display: 'flex', gap: 12 }}>
        <Link href="/" style={{ color: '#424242' }}>{t('nav.home')}</Link>
        <Link href="/news" style={{ color: '#424242' }}>{t('nav.news')}</Link>
        <Link href="/kb" style={{ color: '#424242' }}>{t('nav.kb')}</Link>
        <Link href="/forms" style={{ color: '#424242' }}>{t('nav.forms')}</Link>
        <Link href="/about" style={{ color: '#424242' }}>{t('nav.about')}</Link>
      </nav>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
        <button onClick={toggleLang} style={{ background: 'transparent', color: '#666', border: '1px solid #ddd' }}>{t('header.language')}</button>
      </div>
    </header>
  )
}
