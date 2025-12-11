import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // 服务器配置 (Server Configuration)
  server: {
    // 安全响应头配置 (Security Response Headers)
    // 这些头部提供多层防御以保护应用免受各种攻击
    headers: {
      // X-Frame-Options: 防止点击劫持攻击 (Clickjacking Protection)
      // DENY: 完全禁止页面被嵌入到 iframe 中
      // 这可以防止攻击者通过透明的 iframe 层诱导用户点击
      'X-Frame-Options': 'DENY',
      
      // X-Content-Type-Options: 防止 MIME 类型嗅探 (MIME Sniffing Protection)
      // nosniff: 强制浏览器遵守声明的 Content-Type，不进行 MIME 嗅探
      // 这可以防止浏览器将非可执行文件解释为可执行文件
      'X-Content-Type-Options': 'nosniff',
      
      // X-XSS-Protection: 启用浏览器的 XSS 过滤器 (XSS Filter)
      // 1; mode=block: 检测到 XSS 攻击时阻止页面渲染
      // 注意：现代浏览器依赖 CSP，但此头部提供额外的向后兼容保护
      'X-XSS-Protection': '1; mode=block',
      
      // Referrer-Policy: 控制 Referer 头部信息泄露 (Referrer Information Control)
      // strict-origin-when-cross-origin: 
      //   - 同源请求：发送完整的 URL
      //   - HTTPS -> HTTPS: 仅发送源（origin）
      //   - HTTPS -> HTTP: 不发送 Referer
      // 这可以保护用户隐私和敏感 URL 信息
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      
      // Permissions-Policy: 控制浏览器功能和 API 的访问 (Feature Policy)
      // 禁用不必要的浏览器功能可以减少攻击面
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      
      // Strict-Transport-Security: 强制使用 HTTPS (HSTS)
      // 注意：仅在生产环境的 HTTPS 连接上启用
      // max-age=31536000: 1年有效期
      // includeSubDomains: 应用于所有子域
      // preload: 允许加入 HSTS 预加载列表
      // 在开发环境中注释掉，避免本地 HTTP 连接问题
      // 'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    }
  },
  
  // 预览服务器配置 (Preview Server Configuration)
  // 与开发服务器使用相同的安全头部
  preview: {
    headers: {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
    }
  }
})
