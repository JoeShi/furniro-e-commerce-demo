# Furniro 电商平台技术文档

欢迎查阅 Furniro 家具电商平台的技术文档。本文档提供了完整的项目技术说明、架构设计、组件开发和部署指南。

## 📚 文档导航

### 基础文档

- [01 - 项目概述](./01-project-overview.md) - 项目介绍、技术栈和功能特性
- [02 - 架构设计](./02-architecture.md) - 系统架构、目录结构和数据流
- [04 - 设计系统](./04-design-system.md) - 色彩、排版和样式规范
- [05 - 开发指南](./05-development.md) - 环境配置、编码规范和开发模式
- [06 - 部署指南](./06-deployment.md) - 构建流程、部署配置和性能优化
- [07 - 测试指南](./07-testing.md) - 测试策略、工具使用和最佳实践
- [08 - API 规范](./08-api.md) - 数据结构、接口定义和状态管理

### 组件文档

- [03 - 组件文档](./03-components/)
  - [页面组件](./03-components/pages.md) - LandingPage、ShopPage、ContactPage
  - [布局组件](./03-components/layout.md) - Header、Footer、PageBanner
  - [业务组件](./03-components/business.md) - ProductCard、ProductGrid、FilterPanel、ContactForm
  - [通用组件](./03-components/common.md) - Pagination、FeatureCard、Breadcrumb

## 🚀 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 9.0 或更高版本

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

在浏览器中打开 `http://localhost:5173` 查看应用。

### 运行测试

```bash
npm test          # 监听模式运行测试
npm run test:ui   # 使用 UI 界面运行测试
npm run test:run  # 运行一次测试（CI 模式）
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 🏗️ 技术栈概览

- **React 19.2** - UI 框架
- **TypeScript 5.9** - 类型安全的 JavaScript
- **Vite 7.2** - 构建工具和开发服务器
- **Vitest 4.0** - 单元测试框架
- **CSS Modules** - 组件级作用域样式

## 📦 项目结构

```
furniro-e-commerce-demo/
├── src/
│   ├── components/          # React 组件
│   ├── pages/              # 页面级组件
│   ├── constants/          # 常量和配置
│   ├── types/              # TypeScript 类型定义
│   ├── assets/             # 静态资源
│   └── test/               # 测试工具和配置
├── public/                 # 公共静态资源
├── docs/                   # 技术文档（当前目录）
└── scripts/                # 构建和工具脚本
```

## 🎯 已实现功能

### 页面

- ✅ 首页（Landing Page）- 完整实现
- ✅ 商店页面（Shop Page）- 完整实现
- ✅ 联系页面（Contact Page）- 完整实现

### 核心功能

- ✅ 产品展示和浏览
- ✅ 产品筛选和排序
- ✅ 分页导航
- ✅ 响应式布局
- ✅ 表单验证
- ✅ Hash 路由导航

### 测试覆盖

- ✅ 单元测试（所有组件）
- ✅ 集成测试（页面级）
- ✅ 交互测试（用户事件）
- ✅ 可访问性测试

## 🔗 相关资源

- [项目仓库](https://github.com/JoeShi/furniro-e-commerce-demo)
- [React 官方文档](https://react.dev/)
- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [Vite 官方文档](https://vitejs.dev/)
- [Vitest 官方文档](https://vitest.dev/)

## 📝 文档维护

本文档随项目开发持续更新。如有疑问或建议，请提交 Issue 或联系开发团队。

---

**最后更新时间**: 2025-12-17
