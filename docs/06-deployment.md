# 部署指南

本文档提供 Furniro 项目的完整部署指南，包括构建流程、部署配置、环境变量管理和性能优化。

## 构建流程

### 生产构建

#### 1. 执行构建命令

```bash
npm run build
```

#### 2. 构建步骤

构建过程包括两个主要步骤：

1. **TypeScript 编译**
   ```bash
   tsc -b
   ```
   - 类型检查
   - 生成类型声明文件
   - 验证 TypeScript 配置

2. **Vite 构建**
   ```bash
   vite build
   ```
   - 打包应用代码
   - 优化资源文件
   - 生成生产版本

#### 3. 构建输出

构建完成后，生成的文件位于 `dist/` 目录：

```
dist/
├── assets/
│   ├── index-[hash].js          # 主应用 JavaScript
│   ├── index-[hash].css         # 主应用 CSS
│   ├── [component]-[hash].js    # 代码分割块
│   └── [asset]-[hash].[ext]     # 静态资源
├── assets/                      # 公共静态资源
│   ├── icons/
│   └── images/
└── index.html                   # HTML 入口
```

### 构建优化

Vite 自动执行以下优化：

- **代码分割**: 将代码分割成更小的块
- **Tree Shaking**: 移除未使用的代码
- **压缩**: 压缩 JavaScript 和 CSS
- **资源优化**: 优化图片和字体
- **缓存优化**: 文件名包含内容哈希

### 验证构建

```bash
# 本地预览构建结果
npm run preview

# 浏览器访问
http://localhost:4173
```

## 部署平台

### Vercel 部署（推荐）

#### 优势
- 自动 CI/CD
- 全球 CDN
- 零配置部署
- 免费 HTTPS
- 自动预览部署

#### 部署步骤

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   # 首次部署
   vercel
   
   # 生产部署
   vercel --prod
   ```

4. **配置文件** (可选)
   
   创建 `vercel.json`:
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "devCommand": "npm run dev",
     "installCommand": "npm install",
     "framework": "vite"
   }
   ```

#### GitHub 集成

1. 访问 [vercel.com](https://vercel.com)
2. 使用 GitHub 账号登录
3. 导入 GitHub 仓库
4. Vercel 自动检测 Vite 配置
5. 点击 "Deploy"

自动部署：
- 推送到 `main` 分支 → 生产部署
- Pull Request → 预览部署

### Netlify 部署

#### 部署步骤

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录 Netlify**
   ```bash
   netlify login
   ```

3. **部署项目**
   ```bash
   # 首次部署
   netlify deploy
   
   # 生产部署
   netlify deploy --prod
   ```

4. **配置文件** (可选)
   
   创建 `netlify.toml`:
   ```toml
   [build]
     command = "npm run build"
     publish = "dist"
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

### GitHub Pages 部署

#### 配置 Vite

更新 `vite.config.ts`:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/furniro-e-commerce-demo/', // 仓库名称
});
```

#### 部署脚本

创建 `deploy.sh`:

```bash
#!/usr/bin/env sh

# 构建
npm run build

# 进入构建目录
cd dist

# 如果是第一次部署
git init
git add -A
git commit -m 'deploy'

# 部署到 GitHub Pages
git push -f git@github.com:username/repo.git main:gh-pages

cd -
```

#### 执行部署

```bash
# 添加执行权限
chmod +x deploy.sh

# 执行部署
./deploy.sh
```

### 传统服务器部署

#### 使用 Nginx

1. **构建应用**
   ```bash
   npm run build
   ```

2. **上传文件**
   ```bash
   # 上传 dist 目录到服务器
   scp -r dist/* user@server:/var/www/furniro
   ```

3. **配置 Nginx**
   
   `/etc/nginx/sites-available/furniro`:
   ```nginx
   server {
       listen 80;
       server_name example.com;
       root /var/www/furniro;
       index index.html;
   
       # Gzip 压缩
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
   
       # 缓存静态资源
       location /assets/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   
       # SPA 路由支持
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. **启用配置**
   ```bash
   sudo ln -s /etc/nginx/sites-available/furniro /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

#### 使用 Apache

1. **配置 .htaccess**
   
   在 `dist/` 目录创建 `.htaccess`:
   ```apache
   <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /
       RewriteRule ^index\.html$ - [L]
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /index.html [L]
   </IfModule>
   
   # 启用 Gzip 压缩
   <IfModule mod_deflate.c>
       AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
   </IfModule>
   
   # 缓存控制
   <IfModule mod_expires.c>
       ExpiresActive On
       ExpiresByType image/jpg "access plus 1 year"
       ExpiresByType image/jpeg "access plus 1 year"
       ExpiresByType image/png "access plus 1 year"
       ExpiresByType image/svg+xml "access plus 1 year"
       ExpiresByType text/css "access plus 1 month"
       ExpiresByType application/javascript "access plus 1 month"
   </IfModule>
   ```

## 环境变量

### 开发环境变量

创建 `.env.development`:

```env
# API 端点
VITE_API_URL=http://localhost:3000/api

# Figma API
VITE_FIGMA_FILE_ID=your-file-id
VITE_FIGMA_TOKEN=your-token

# 功能开关
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG=true
```

### 生产环境变量

创建 `.env.production`:

```env
# API 端点
VITE_API_URL=https://api.example.com

# 功能开关
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG=false

# CDN 地址
VITE_CDN_URL=https://cdn.example.com
```

### 使用环境变量

```typescript
// 访问环境变量
const apiUrl = import.meta.env.VITE_API_URL;
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;

// 类型定义
interface ImportMetaEnv {
  VITE_API_URL: string;
  VITE_ENABLE_ANALYTICS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### 环境变量最佳实践

1. **不要提交敏感信息**
   ```gitignore
   # .gitignore
   .env.local
   .env.*.local
   ```

2. **提供示例文件**
   ```bash
   # .env.example
   VITE_API_URL=
   VITE_FIGMA_TOKEN=
   ```

3. **在部署平台配置**
   - Vercel: 项目设置 → Environment Variables
   - Netlify: 网站设置 → Build & deploy → Environment

## 性能优化

### 代码优化

#### 1. 代码分割

```typescript
// 路由级代码分割
import { lazy, Suspense } from 'react';

const ShopPage = lazy(() => import('./pages/ShopPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Suspense>
  );
}
```

#### 2. Tree Shaking

```typescript
// ✅ 只导入需要的模块
import { useState, useEffect } from 'react';

// ❌ 避免导入整个库
import * as React from 'react';
```

#### 3. 组件优化

```typescript
// 使用 React.memo 避免不必要的重渲染
export const ProductCard = React.memo(({ product }) => {
  // ...
});

// 使用 useMemo 缓存计算
const sortedProducts = useMemo(() => {
  return products.sort((a, b) => a.price - b.price);
}, [products]);
```

### 资源优化

#### 1. 图片优化

```bash
# 使用 WebP 格式
# 使用适当的尺寸
# 启用懒加载

# 图片压缩工具
npm install -D vite-plugin-imagemin
```

配置图片优化：

```typescript
// vite.config.ts
import imagemin from 'vite-plugin-imagemin';

export default defineConfig({
  plugins: [
    imagemin({
      gifsicle: { optimizationLevel: 7 },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 80 },
      svgo: {
        plugins: [
          { name: 'removeViewBox', active: false },
          { name: 'removeEmptyAttrs', active: true }
        ]
      }
    })
  ]
});
```

#### 2. 字体优化

```css
/* 预加载字体 */
<link rel="preload" href="/fonts/Poppins-Regular.woff2" as="font" type="font/woff2" crossorigin>

/* 使用 font-display */
@font-face {
  font-family: 'Poppins';
  src: url('/fonts/Poppins-Regular.woff2') format('woff2');
  font-display: swap;
}
```

#### 3. CSS 优化

```typescript
// vite.config.ts
export default defineConfig({
  css: {
    devSourcemap: true,
    // CSS 代码分割
    modules: {
      localsConvention: 'camelCaseOnly'
    }
  },
  build: {
    // CSS 压缩
    cssMinify: 'esbuild'
  }
});
```

### 缓存策略

#### 1. 文件名哈希

Vite 自动为文件生成哈希：

```
assets/index-[hash].js
assets/index-[hash].css
```

#### 2. HTTP 缓存头

```nginx
# Nginx 配置
location /assets/ {
    # 静态资源缓存 1 年
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location /index.html {
    # HTML 不缓存
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

#### 3. Service Worker

```typescript
// 注册 Service Worker（可选）
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js');
  });
}
```

### CDN 配置

#### 1. 配置 CDN

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    // CDN 地址
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]'
      }
    }
  },
  // 生产环境使用 CDN
  base: process.env.NODE_ENV === 'production' 
    ? 'https://cdn.example.com/' 
    : '/'
});
```

#### 2. 资源预加载

```html
<!-- index.html -->
<head>
  <!-- DNS 预解析 -->
  <link rel="dns-prefetch" href="https://cdn.example.com">
  
  <!-- 预连接 -->
  <link rel="preconnect" href="https://cdn.example.com">
  
  <!-- 预加载关键资源 -->
  <link rel="preload" href="/assets/logo.png" as="image">
</head>
```

## 监控和分析

### 性能监控

#### 1. Web Vitals

```bash
npm install web-vitals
```

```typescript
// src/vitals.ts
import { onCLS, onFID, onFCP, onLCP, onTTFB } from 'web-vitals';

function sendToAnalytics(metric: any) {
  // 发送到分析服务
  console.log(metric);
}

onCLS(sendToAnalytics);
onFID(sendToAnalytics);
onFCP(sendToAnalytics);
onLCP(sendToAnalytics);
onTTFB(sendToAnalytics);
```

#### 2. 错误追踪

```typescript
// 全局错误处理
window.addEventListener('error', (event) => {
  console.error('Global error:', event.error);
  // 发送到错误追踪服务
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
  // 发送到错误追踪服务
});
```

### 分析工具

#### Google Analytics

```html
<!-- index.html -->
<head>
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  </script>
</head>
```

## 安全配置

### HTTPS

确保生产环境使用 HTTPS：

1. **获取 SSL 证书**
   - Let's Encrypt (免费)
   - Cloudflare (免费)
   - 商业证书提供商

2. **配置 Nginx**
   ```nginx
   server {
       listen 443 ssl http2;
       server_name example.com;
   
       ssl_certificate /path/to/cert.pem;
       ssl_certificate_key /path/to/key.pem;
   
       # SSL 配置
       ssl_protocols TLSv1.2 TLSv1.3;
       ssl_ciphers HIGH:!aNULL:!MD5;
   }
   
   # HTTP 重定向到 HTTPS
   server {
       listen 80;
       server_name example.com;
       return 301 https://$server_name$request_uri;
   }
   ```

### 安全头

```nginx
# Nginx 配置
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:;" always;
```

### 环境变量安全

- 不要在客户端代码中暴露敏感信息
- API 密钥应存储在后端
- 使用环境变量存储配置

## 部署检查清单

### 构建前

- [ ] 运行所有测试：`npm test:run`
- [ ] 运行代码检查：`npm run lint`
- [ ] 检查 TypeScript 编译：`tsc --noEmit`
- [ ] 更新版本号
- [ ] 更新 CHANGELOG

### 构建

- [ ] 执行生产构建：`npm run build`
- [ ] 验证构建输出
- [ ] 检查打包大小
- [ ] 本地预览：`npm run preview`

### 部署后

- [ ] 验证所有页面正常工作
- [ ] 检查控制台无错误
- [ ] 测试响应式布局
- [ ] 验证 HTTPS 正常工作
- [ ] 检查性能指标
- [ ] 测试主要功能流程

### SEO 优化

- [ ] 添加 meta 标签
- [ ] 设置 robots.txt
- [ ] 创建 sitemap.xml
- [ ] 配置 Open Graph 标签
- [ ] 添加结构化数据

## 回滚策略

### 快速回滚

```bash
# Vercel
vercel rollback

# Netlify
netlify rollback

# Git 回滚
git revert HEAD
git push origin main
```

### 版本管理

```bash
# 使用 Git tags 管理版本
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

# 回滚到特定版本
git checkout v1.0.0
npm run build
# 重新部署
```

---

**上一篇**: [开发指南](./05-development.md)  
**下一篇**: [测试指南](./07-testing.md)
