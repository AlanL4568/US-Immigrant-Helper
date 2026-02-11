export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

// Ollama API endpoint
// Ollama API 端点
// If using a cloud API, replace this URL with the actual endpoint.
// 如果使用云端 API，请将此 URL 替换为实际端点。
const OLLAMA_URL = 'http://localhost:11434/v1/chat/completions'

// Single unified model
// 单一统一模型
const MODEL = 'gpt-oss:120b-cloud'

/**
 * Build system prompt based on locale
 * 根据语言环境构建系统提示词
 * @param locale 'zh' | 'en'
 */
function buildSystemPrompt(locale: 'zh' | 'en') {
  if (locale === 'zh') {
    return '你是“NC 新移民助手”，服务对象是刚到北卡罗莱纳的新移民（包括华人、印度、拉美、非洲等）。请用清晰中文、结构化的方式回答，分为：步骤 → 需要的文件 → 时间 → 地点 → 官方链接 → 注意事项。避免法律建议；提供安全指导。'
  }
  return 'You are the "NC Newcomer Helper" assisting immigrants newly arrived in North Carolina. Answer clearly and structurally with: Steps → Required Documents → Timeline → Locations → Official Links → Notes. Avoid legal advice; instead provide safety guidance and recommend resources.'
}

/**
 * Call Ollama API
 * 调用 Ollama API
 * @param messages Chat history / 聊天记录
 * @param model Model name / 模型名称
 */
export async function callOllama(messages: ChatMessage[], model: string): Promise<string> {
  // Check if Ollama is accessible - though this fetch will just fail if not.
  // Note: Localhost access from browser might need OLLAMA_ORIGINS="*" if ports differ, but we'll assume setup is correct or proxy is used.
  // Standard vite dev server runs on 5173, ollama on 11434. Cross-origin request.
  // 检查 Ollama 是否可访问。注意跨域请求问题，假设开发环境已配置好或使用了代理。
  
  try {
    const resp = await fetch(OLLAMA_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
        stream: false // Using non-streaming for simplicity / 为了简单起见不使用流式传输
      }),
    })

    if (!resp.ok) {
      const text = await resp.text()
      throw new Error(`Ollama API error: ${resp.status} ${text}`)
    }
    const data = await resp.json()
    return data.choices?.[0]?.message?.content ?? ''
  } catch (e: any) {
    console.error('Ollama call failed', e)
    throw new Error(`Failed to connect to AI Service (${OLLAMA_URL}). Ensure service is running and model '${model}' is available. Error: ${e.message}`)
  }
}

/**
 * Ask AI using the unified model.
 * 使用统一模型询问 AI。
 * @param _provider - Deprecated, kept for compatibility but ignored. / 已弃用，保留兼容性但被忽略。
 * @param question - User question / 用户问题
 * @param locale - Current locale / 当前语言
 */
export async function askAI(_provider: string, question: string, locale: 'zh' | 'en'): Promise<string> {
  const sys = buildSystemPrompt(locale)
  const msgs: ChatMessage[] = [
    { role: 'system', content: sys },
    { role: 'user', content: question },
  ]

  // Always use the single unified model
  // 始终使用单一统一模型
  return callOllama(msgs, MODEL)
}
