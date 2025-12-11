# Furniro - 现代家具电商平台

一个使用 React、TypeScript 和 Vite 构建的现代化家具电商应用，专注于视觉体验和用户交互。

## 技术栈

- **React 19.2** - 使用最新特性的 UI 框架
- **TypeScript 5.9** - 严格类型检查的 JavaScript
- **Vite 7.2** - 快速的构建工具和开发服务器（支持 HMR）
- **Vitest 4.0** - 快速的单元测试框架
- **React Testing Library 16.3** - React 组件测试工具
- **ESLint 9** - 代码质量检查

## 🔒 安全特性

本应用遵循 OWASP Top 10 安全指南和深度防御策略，实现了以下安全措施：

- ✅ **内容安全策略 (CSP)** - 防止 XSS 攻击和数据注入
- ✅ **安全响应头** - X-Frame-Options, X-Content-Type-Options, X-XSS-Protection 等
- ✅ **输入清理和验证** - 所有用户输入经过 HTML 实体编码和验证
- ✅ **敏感数据保护** - 无敏感信息日志记录
- ✅ **长度限制** - 防止 DoS 攻击
- ✅ **严格的邮箱验证** - 防止邮箱头注入攻击

**详细文档**:
- 📖 [完整安全文档](./SECURITY.md)
- 🚀 [快速参考指南](./docs/SECURITY_QUICK_REFERENCE.md)
- ✅ [验证指南](./SECURITY_VALIDATION.md)

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

启动开发服务器，支持热模块替换（HMR），默认运行在 `http://localhost:5173`

### 构建生产版本

```bash
npm run build
```

执行 TypeScript 编译和 Vite 构建，输出到 `dist/` 目录

### 预览生产构建

```bash
npm run preview
```

本地预览生产构建版本

### 运行测试

```bash
# 监听模式运行测试
npm test

# 运行测试 UI
npm run test:ui

# 单次运行测试（CI 模式）
npm run test:run

# 运行安全测试
npm test security.test.ts
npm test ContactForm.test.tsx
```

### 安全审计

```bash
# 检查依赖漏洞
npm audit

# 自动修复可修复的漏洞
npm audit fix
```

### 代码检查

```bash
npm run lint
```

## 项目结构

```
furniro-e-commerce/
├── src/
│   ├── components/          # React 组件（按功能组织）
│   │   ├── Header/         # 导航头部
│   │   ├── Hero/           # 主横幅区域
│   │   ├── BrowseRange/    # 分类浏览区域
│   │   ├── Products/       # 产品列表区域
│   │   ├── Inspiration/    # 灵感轮播区域
│   │   ├── ShareSetup/     # 画廊/分享区域
│   │   ├── ContactForm/    # 联系表单（带安全防护）
│   │   └── Footer/         # 页脚
│   ├── pages/              # 页面级组件
│   ├── constants/          # 应用常量和数据
│   ├── types/              # TypeScript 类型定义
│   ├── utils/              # 工具函数（包括安全工具）
│   ├── assets/             # 静态资源
│   └── test/               # 测试配置和工具
├── public/                 # 公共静态资源
│   └── assets/            # Figma 下载的资源
├── scripts/               # 构建和工具脚本
├── docs/                  # 项目文档
├── SECURITY.md            # 安全文档
├── SECURITY_VALIDATION.md # 安全验证指南
└── dist/                  # 生产构建输出（自动生成）
```

## 已实现功能

### 着陆页

完整实现的着陆页包含以下部分：

1. **Header** - 带有 logo、菜单链接和操作图标的导航栏
2. **Hero** - 主横幅区域，展示促销内容
3. **Browse Range** - 分类浏览区域，展示家具类别
4. **Products** - 产品列表网格，展示 8 个精选产品
   - 产品卡片包含图片、名称、描述和价格
   - 折扣标签和"新品"徽章
   - 悬停交互效果
5. **Inspiration** - 房间灵感轮播，展示风格化空间
6. **Share Setup** - 画廊区域，展示家具布置示例
7. **Footer** - 网站页脚，包含链接、联系信息和订阅表单

### 测试覆盖

所有组件都有完整的测试覆盖，使用 Vitest 和 React Testing Library，包括：

- 单元测试 - 所有组件和工具函数
- 集成测试 - 页面级组件交互
- 安全测试 - XSS 防护、输入验证、敏感数据保护

**安全测试覆盖**:
- ✅ HTML 实体编码测试（20+ 测试用例）
- ✅ XSS 攻击向量测试
- ✅ 输入清理和验证测试
- ✅ 表单数据清理测试
- ✅ 敏感数据不泄露测试

## 组件规范

每个组件遵循一致的模式：
- `ComponentName.tsx` - 主组件文件
- `ComponentName.module.css` - CSS 模块样式
- `ComponentName.test.tsx` - Vitest 单元测试
- `index.ts` - 导出文件

## 资源管理

资源通过 Figma 集成管理，使用下载脚本从设计文件获取图片和图标：

```bash
node scripts/download-figma-assets.js
```

## 配置文件

- `vite.config.ts` - Vite 配置
- `vitest.config.ts` - Vitest 测试配置
- `eslint.config.js` - ESLint 扁平化配置
- `tsconfig.json` - TypeScript 项目引用
- `tsconfig.app.json` - 应用特定的 TypeScript 配置
- `tsconfig.node.json` - Node/构建特定的 TypeScript 配置

## 开发规范

- React 组件使用函数语法和 Hooks
- 启用 StrictMode
- 强制执行 TypeScript 严格模式
- 全局使用 ES 模块
- CSS 模块用于作用域样式
- 完整的测试覆盖率

## 浏览器支持

现代浏览器，支持 ES2020+ 特性
