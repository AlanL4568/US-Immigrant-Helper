'use client'

import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import NewsSection from '@/components/NewsSection'

// Home page component
// 首页组件
export default function Home() {
  const { t } = useTranslation()
  return (
    <div className="hero">
      <div className="container">
        <h1>{t('home.welcome')}</h1>
        <p>{t('home.tagline')}</p>
        <Link href="/kb" style={{ display: 'inline-block', marginTop: 12 }}>
          {t('home.hero_cta')}
        </Link>
      </div>
      {/* Show latest 3 news items / 显示最新的 3 条新闻 */}
      <NewsSection limit={3} />
    </div>
  )
}
