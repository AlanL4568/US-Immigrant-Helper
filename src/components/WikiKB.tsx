'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { KB_DATA } from '@/lib/data'
import Fuse from 'fuse.js'
import './WikiKB.css'

// Wikipedia-style Knowledge Base component
// 维基百科风格的指南库组件
export default function WikiKB() {
  const { t, i18n } = useTranslation()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [q, setQ] = useState('')

  // Initialize Fuse.js for fuzzy search
  // 初始化 Fuse.js 进行模糊搜索
  const fuse = new Fuse(KB_DATA.map(item => ({
    id: item.id,
    text: i18n.language === 'zh' ? item.zh : item.en,
    tags: item.tags,
    original: item
  })), { includeScore: true, keys: ['text', 'tags'] })

  // Get search results or default list
  // 获取搜索结果或默认列表
  const results = q 
    ? fuse.search(q).map(r => r.item) 
    : KB_DATA.map(item => ({
        id: item.id,
        text: i18n.language === 'zh' ? item.zh : item.en,
        tags: item.tags,
        original: item
      }))

  // Find currently selected item
  // 查找当前选中的项目
  const selectedItem = selectedId 
    ? KB_DATA.find(item => item.id === selectedId) 
    : null

  // Group by tags for the sidebar if no search
  // 如果没有搜索，则按标签分组显示在侧边栏
  const categories: Record<string, typeof results> = {}
  if (!q) {
    results.forEach(item => {
      const tag = item.tags[0] || 'other'
      if (!categories[tag]) categories[tag] = []
      categories[tag].push(item)
    })
  }

  return (
    <div className="wiki-container">
      {/* Sidebar navigation / 侧边栏导航 */}
      <div className="wiki-sidebar">
        <div className="wiki-search-box">
          <input
            placeholder={t('kb.search_placeholder')}
            value={q}
            onChange={e => setQ(e.target.value)}
            className="wiki-search-input"
          />
        </div>
        <div className="wiki-nav">
          {q ? (
            <ul>
              {results.map(item => (
                <li key={item.id}>
                  <button 
                    className={`wiki-nav-item ${selectedId === item.id ? 'active' : ''}`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    {item.text}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            Object.entries(categories).map(([cat, items]) => (
              <div key={cat} className="wiki-category">
                <h3 className="wiki-category-title">{cat.toUpperCase()}</h3>
                <ul>
                  {items.map(item => (
                    <li key={item.id}>
                      <button 
                        className={`wiki-nav-item ${selectedId === item.id ? 'active' : ''}`}
                        onClick={() => setSelectedId(item.id)}
                      >
                        {item.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      </div>
      {/* Main content area / 主内容区域 */}
      <div className="wiki-content">
        {selectedItem ? (
          <article>
            <h1 className="wiki-title">
              {i18n.language === 'zh' ? selectedItem.zh : selectedItem.en}
            </h1>
            <div className="wiki-meta">
              <span>Tags: {selectedItem.tags.join(', ')}</span>
            </div>
            <div className="wiki-body">
              <p>
                {/* Placeholder content since we only have titles in KB_DATA */}
                {/* 占位符内容，因为目前 KB_DATA 中只有标题 */}
                {i18n.language === 'zh' 
                  ? '此处将显示详细指南内容。目前仅为演示标题。' 
                  : 'Detailed guide content will appear here. Currently only showing the title.'}
              </p>
              <div className="wiki-placeholder-text">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <h3>1. Overview</h3>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                <h3>2. Instructions</h3>
                <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
              </div>
            </div>
          </article>
        ) : (
          <div className="wiki-welcome">
            <h1>{t('kb.title')}</h1>
            <p>{t('home.welcome')}</p>
            <p>{t('home.tagline')}</p>
            <p>Select a topic from the sidebar to start reading.</p>
          </div>
        )}
      </div>
    </div>
  )
}
