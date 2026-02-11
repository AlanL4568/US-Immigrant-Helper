'use client'

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Translation resources
// 翻译资源
const resources = {
  en: {
    translation: {
      appName: 'NC Newcomer Helper',
      nav: {
        home: 'Home',
        kb: 'Knowledge Base',
        forms: 'Forms Assistant',
        news: 'News',
        about: 'About'
      },
      header: {
        language: '中文/English'
      },
      home: {
        welcome: 'Welcome to NC Newcomer Helper',
        tagline: 'A bilingual assistant to help immigrants settle in North Carolina.',
        hero_cta: 'Explore the Knowledge Base'
      },
      kb: {
        title: 'NC Local Guides',
        search_placeholder: 'Search topics (e.g., school registration, DMV, bank)',
        no_results: 'No matching results. Try another keyword.'
      },
      news: {
        latest_news: 'Latest News'
      },
      forms: {
        title: 'Forms Assistant',
        desc: 'Paste English forms or contracts. The AI can translate, explain legal terms, and give filling examples.',
        input_placeholder: 'Paste text here... (e.g., school registration form, medical form, lease)',
        submit: 'Submit for AI Analysis'
      },
      chat: {
        open: 'Ask AI',
        model: 'Model',
      }
    }
  },
  zh: {
    translation: {
      appName: 'NC 新移民助手',
      nav: {
        home: '首页',
        kb: '北卡指南库',
        forms: '表格助手',
        news: '新闻动态',
        about: '关于项目'
      },
      header: {
        language: '中文/English'
      },
      home: {
        welcome: '欢迎来到 NC 新移民助手',
        tagline: '一个帮你快速在北卡落地的中英双语助手。',
        hero_cta: '开始浏览指南库'
      },
      kb: {
        title: '北卡本地指南库',
        search_placeholder: '搜索主题（如：学校注册、DMV、银行）',
        no_results: '没有匹配内容，请尝试其他关键词。'
      },
      news: {
        latest_news: '最新动态'
      },
      forms: {
        title: '英文表格助手',
        desc: '粘贴英文表格或合同，AI 可翻译、解释法律术语，并给出填写示例。',
        input_placeholder: '在此粘贴文本…（如学校注册表、医院表格、租房合同）',
        submit: '提交 AI 分析'
      },
      chat: {
        open: 'AI 问答',
        model: '模型',
      }
    }
  }
}

// Initialize i18next
// 初始化 i18next
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh', // Default language / 默认语言
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  })

export default i18n
