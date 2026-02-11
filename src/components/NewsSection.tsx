'use client'

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import './NewsSection.css'

// News item interface / 新闻项接口
interface NewsItem {
  id: string
  title: string
  date: string
  content: string
  image?: string
}

// News Section Component
// 新闻板块组件
// limit: Optional number of items to show / 可选：显示的条目数量限制
export default function NewsSection({ limit }: { limit?: number }) {
  const { t } = useTranslation()
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch news data on mount
  // 组件加载时获取新闻数据
  useEffect(() => {
    fetch('/news.json')
      .then(res => res.json())
      .then(data => {
        // Sort by date descending
        // 按日期降序排列
        const sorted = data.sort((a: NewsItem, b: NewsItem) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        )
        setNews(sorted)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to load news:', err)
        setLoading(false)
      })
  }, [])

  // Slice data if limit provided
  // 如果提供了限制，则截取数据
  const displayNews = limit ? news.slice(0, limit) : news

  return (
    <div className="news-section">
      <div className="container">
        <h2 className="news-title">
            <Link href="/news" style={{ textDecoration: 'none', color: 'inherit' }}>
                {t('news.latest_news')}
            </Link>
        </h2>
        {loading && <p>Loading news...</p>}
        <div className="news-grid">
          {displayNews.map(item => (
            <div key={item.id} className="news-card">
              {item.image && (
                <div className="news-image" style={{ backgroundImage: `url(${item.image})` }} />
              )}
              <div className="news-content">
                <div className="news-date">{item.date}</div>
                <h3 className="news-item-title">{item.title}</h3>
                <p className="news-excerpt">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
