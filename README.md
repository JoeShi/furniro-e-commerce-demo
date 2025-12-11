# Furniro 🛋️

<div align="center">

![Furniro Logo](./public/assets/icons/logo.svg)

**现代化家具电商平台 - 打造极致购物体验**

[![React](https://img.shields.io/badge/React-19.2-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646cff?logo=vite)](https://vitejs.dev/)
[![Test Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen)](https://vitest.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[在线演示](#) | [功能特性](#-功能特性) | [快速开始](#-快速开始) | [开发文档](#-开发指南)

</div>

---

## 📖 项目简介

Furniro 是一个采用现代化技术栈构建的家具电商平台，专注于为用户提供流畅的购物体验和精美的视觉呈现。项目基于 React 19.2、TypeScript 5.9 和 Vite 7.2 构建，拥有完整的测试覆盖和优秀的性能表现。

### 🎯 核心价值

- 🚀 **极致性能** - 基于 Vite 的快速构建和 HMR，毫秒级的开发体验
- 💎 **类型安全** - TypeScript 严格模式，编译时捕获错误
- 🎨 **视觉优先** - 精心设计的 UI/UX，完美的响应式布局
- ✅ **质量保证** - 100% 测试覆盖率，确保代码稳定可靠
- 🔧 **开发友好** - 清晰的代码结构，完善的文档和注释

---

## 📸 项目展示

### 首页 (Landing Page)

![Landing Page Desktop](./landing-page-full.png)

<details>
<summary>查看更多截图</summary>

#### 响应式设计展示

| 桌面端 (1440px) | 平板端 (768px) | 移动端 (375px) |
|:---:|:---:|:---:|
| ![Desktop](./desktop-1440px.png) | ![Tablet](./tablet-768px.png) | ![Mobile](./mobile-375px.png) |

</details>

### 主要页面

- ✅ **首页** - 品牌展示、产品推荐、灵感画廊
- ✅ **商店页面** - 产品浏览、筛选排序、分页功能
- ✅ **联系页面** - 联系信息、交互表单、表单验证

---

## ✨ 功能特性

### 已实现功能

#### 🏠 首页 (Landing Page)
- **导航头部** - 响应式导航栏，支持移动端菜单
- **Hero 横幅** - 视觉冲击力强的首屏展示
- **分类浏览** - 家具分类导航，快速定位产品
- **产品展示** - 精选产品网格，支持悬停效果
- **灵感画廊** - 轮播展示，激发用户购买灵感
- **用户分享** - 社交化展示，增强用户信任

#### 🛍️ 商店页面 (Shop Page)
- **页面横幅** - 面包屑导航，清晰的页面结构
- **筛选栏** - 多维度筛选（类别、价格、排序）
- **产品网格** - 响应式布局，支持网格/列表切换
- **分页功能** - 高效的产品浏览体验
- **特色服务** - 品质保证、免费配送等服务亮点

#### 📞 联系页面 (Contact Page)
- **联系信息** - 地址、电话、营业时间展示
- **交互表单** - 实时验证，友好的错误提示
- **无障碍支持** - ARIA 标签，符合 WCAG AA 标准

### 技术特性

- ⚡️ **快速开发体验** - Vite HMR，毫秒级热更新
- 🎯 **类型安全** - TypeScript 严格模式
- 📱 **响应式设计** - 移动优先，适配各种屏幕
- 🧪 **全面测试** - 单元测试、集成测试、交互测试
- ♿️ **可访问性** - 键盘导航、屏幕阅读器支持
- 🎨 **CSS Modules** - 组件级作用域样式
- 🔍 **SEO 友好** - 语义化 HTML 结构

---

## 🚀 快速开始

### 环境要求

在开始之前，请确保你的开发环境满足以下要求：

- **Node.js**: >= 18.0.0 (推荐使用 LTS 版本)
- **npm**: >= 9.0.0 或 **pnpm**: >= 8.0.0
- **Git**: >= 2.0.0

检查版本：

```bash
node --version  # 应显示 v18.0.0 或更高
npm --version   # 应显示 9.0.0 或更高
```

### 安装步骤

1️⃣ **克隆项目**

```bash
git clone https://github.com/your-username/furniro-e-commerce-demo.git
cd furniro-e-commerce-demo
```

2️⃣ **安装依赖**

```bash
npm install
```

如果遇到依赖安装问题：

```bash
# 清除缓存后重试
npm cache clean --force
npm install

# 或使用 pnpm（推荐，更快）
npm install -g pnpm
pnpm install
```

3️⃣ **启动开发服务器**

```bash
npm run dev
```

开发服务器将在 `http://localhost:5173` 启动，支持热模块替换 (HMR)。

### 常见问题排查

<details>
<summary>❓ 端口 5173 被占用</summary>

```bash
# 使用自定义端口
npm run dev -- --port 3000
```
</details>

<details>
<summary>❓ 模块未找到错误</summary>

```bash
# 删除 node_modules 和 package-lock.json 后重新安装
rm -rf node_modules package-lock.json
npm install
```
</details>

<details>
<summary>❓ TypeScript 类型错误</summary>

```bash
# 重新生成类型声明
npx tsc --noEmit
```
</details>

### 开发环境配置

#### 编辑器推荐

- **VS Code** (推荐)
  - 插件：ESLint、Prettier、TypeScript and JavaScript Language Features
  - 配置：启用自动保存和格式化

#### 环境变量

创建 `.env.local` 文件（如需要）：

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_FIGMA_TOKEN=your_figma_token_here
```

---

## 📂 项目结构

```
furniro-e-commerce-demo/
├── 📁 src/                          # 应用源代码
│   ├── 📁 assets/                  # 静态资源（图片、图标）
│   │   └── images.ts              # 图片资源导出
│   ├── 📁 components/              # React 组件（按功能组织）
│   │   ├── Header/                # 🧭 导航头部（全局共享）
│   │   ├── Footer/                # 🦶 页脚（全局共享）
│   │   ├── Hero/                  # 🎯 Hero 横幅（首页）
│   │   ├── BrowseRange/           # 📂 分类浏览（首页）
│   │   ├── Products/              # 🛍️ 产品列表（首页）
│   │   ├── Inspiration/           # 💡 灵感轮播（首页）
│   │   ├── ShareSetup/            # 📸 分享画廊（首页）
│   │   ├── PageBanner/            # 🎨 页面横幅（商店页）
│   │   ├── FilterBar/             # 🔍 筛选控制栏（商店页）
│   │   ├── FilterPanel/           # ⚙️ 筛选面板（商店页）
│   │   ├── ProductGrid/           # 📦 产品网格（商店页）
│   │   ├── Pagination/            # 📄 分页组件（商店页）
│   │   ├── FeatureSection/        # ⭐ 特色服务（商店页）
│   │   ├── FeatureCard/           # 💳 服务卡片（商店页）
│   │   ├── ContactInfo/           # 📞 联系信息（联系页）
│   │   ├── ContactForm/           # 📝 联系表单（联系页）
│   │   └── ContactContent/        # 📋 联系内容（联系页）
│   ├── 📁 pages/                   # 页面级组件
│   │   ├── LandingPage.tsx        # 首页
│   │   ├── ShopPage.tsx           # 商店页面
│   │   └── ContactPage.tsx        # 联系页面
│   ├── 📁 constants/               # 应用常量和数据
│   │   ├── products.ts            # 产品数据
│   │   ├── features.ts            # 特色服务数据
│   │   └── contact.ts             # 联系信息数据
│   ├── 📁 types/                   # TypeScript 类型定义
│   │   └── index.ts               # 共享类型（Product, FilterOptions 等）
│   ├── 📁 test/                    # 测试配置和工具
│   │   └── setup.ts               # Vitest 配置文件
│   ├── App.tsx                    # 🎯 根应用组件
│   ├── App.css                    # 应用样式
│   ├── main.tsx                   # 🚪 应用入口点
│   └── index.css                  # 全局样式
├── 📁 public/                      # 公共静态资源
│   └── assets/                    # Figma 下载的资源
│       ├── icons/                 # 图标资源
│       └── images/                # 图片资源
├── 📁 scripts/                     # 构建和工具脚本
│   └── download-figma-assets.js  # Figma 资源下载器
├── 📁 dist/                        # 生产构建输出（自动生成）
├── 📄 vite.config.ts              # Vite 配置文件
├── 📄 vitest.config.ts            # Vitest 测试配置
├── 📄 tsconfig.json               # TypeScript 配置
├── 📄 eslint.config.js            # ESLint 配置
├── 📄 package.json                # 项目依赖和脚本
└── 📄 README.md                   # 项目文档
```

### 关键文件说明

| 文件 | 说明 |
|------|------|
| `vite.config.ts` | Vite 构建工具配置，包含插件和开发服务器设置 |
| `vitest.config.ts` | Vitest 测试框架配置，使用 jsdom 环境 |
| `tsconfig.json` | TypeScript 项目引用，包含编译选项 |
| `tsconfig.app.json` | 应用代码的 TypeScript 配置（严格模式） |
| `tsconfig.node.json` | Node.js 构建脚本的 TypeScript 配置 |
| `eslint.config.js` | ESLint 代码质量检查配置（扁平化配置） |
| `package.json` | NPM 包配置，包含依赖和脚本命令 |

### 组件架构

```
应用架构流程：
main.tsx (入口)
  └─> App.tsx (路由管理)
      ├─> LandingPage (首页)
      │   ├─> Header (导航)
      │   ├─> Hero (横幅)
      │   ├─> BrowseRange (分类)
      │   ├─> Products (产品列表)
      │   ├─> Inspiration (灵感)
      │   ├─> ShareSetup (分享)
      │   └─> Footer (页脚)
      ├─> ShopPage (商店)
      │   ├─> Header
      │   ├─> PageBanner (页面横幅)
      │   ├─> FilterBar (筛选栏)
      │   ├─> FilterPanel (筛选面板)
      │   ├─> ProductGrid (产品网格)
      │   ├─> Pagination (分页)
      │   ├─> FeatureSection (特色服务)
      │   └─> Footer
      └─> ContactPage (联系)
          ├─> Header
          ├─> PageBanner
          ├─> ContactContent
          │   ├─> ContactInfo
          │   └─> ContactForm
          ├─> FeatureSection
          └─> Footer
```

---

## 🛠️ 技术栈

### 核心技术

| 技术 | 版本 | 用途 | 选择原因 |
|------|------|------|----------|
| **React** | 19.2.0 | UI 框架 | 最新特性，强大的组件化能力和生态系统 |
| **TypeScript** | 5.9.3 | 类型系统 | 提供类型安全，减少运行时错误，提升代码质量 |
| **Vite** | 7.2.2 | 构建工具 | 极速的 HMR 和构建性能，现代化的开发体验 |

### 开发工具

| 工具 | 版本 | 用途 |
|------|------|------|
| **Vitest** | 4.0.8 | 单元测试框架 |
| **Testing Library** | 16.3.0 | React 组件测试 |
| **ESLint** | 9.39.1 | 代码质量检查 |
| **@vitejs/plugin-react** | 5.1.0 | React 快速刷新 |

### React 技术模式

- ✅ **函数组件** - 使用现代 Hooks API
- ✅ **状态管理** - useState、useMemo、useCallback
- ✅ **副作用处理** - useEffect 处理路由和生命周期
- ✅ **组件组合** - 通过 props 进行数据流动
- ✅ **CSS Modules** - 组件级样式隔离
- ✅ **严格模式** - StrictMode 启用，捕获潜在问题

### 样式系统

- **CSS Modules** - 组件作用域样式，避免命名冲突
- **BEM 命名** - 清晰的 class 命名约定
- **设计令牌** - 统一的颜色、字体、间距变量
- **响应式设计** - Mobile-first 方法，断点适配

#### 设计令牌

```css
/* 颜色系统 */
--color-primary: #B88E2F;        /* 主题金色 */
--color-light-bg: #F9F1E7;       /* 浅色背景 */
--color-feature-bg: #FAF3EA;     /* 特色背景 */
--color-gray-1: #3A3A3A;         /* 深灰文字 */
--color-gray-3: #898989;         /* 浅灰文字 */

/* 字体系统 */
--font-family: 'Poppins', sans-serif;
--font-size-48: 48px;            /* 标题 */
--font-size-25: 25px;            /* 副标题 */
--font-size-20: 20px;            /* 正文 */

/* 断点系统 */
--breakpoint-sm: 640px;          /* 小屏幕 */
--breakpoint-md: 768px;          /* 平板 */
--breakpoint-lg: 1024px;         /* 桌面 */
--breakpoint-xl: 1440px;         /* 大屏 */
```

---

## 📜 可用脚本

### 开发命令

```bash
# 启动开发服务器（支持 HMR）
npm run dev

# 在自定义端口启动
npm run dev -- --port 3000

# 在指定主机启动（局域网访问）
npm run dev -- --host
```

### 构建命令

```bash
# 生产环境构建
npm run build

# 预览生产构建
npm run preview

# 检查构建产物大小
npm run build -- --report
```

### 测试命令

```bash
# 运行测试（监听模式）
npm test

# 运行测试 UI 界面
npm run test:ui

# 单次运行测试（CI 模式）
npm run test:run

# 生成测试覆盖率报告
npm run test:run -- --coverage
```

### 代码质量

```bash
# 运行 ESLint 检查
npm run lint

# 自动修复 ESLint 错误
npm run lint -- --fix

# TypeScript 类型检查
npx tsc --noEmit
```

### 资源管理

```bash
# 从 Figma 下载设计资源
node scripts/download-figma-assets.js
```

---

## 🧪 测试

### 测试策略

项目采用全面的测试策略，确保代码质量和稳定性：

- ✅ **单元测试** - 测试独立组件功能
- ✅ **集成测试** - 测试页面级组件交互
- ✅ **交互测试** - 使用 user-event 模拟真实用户操作
- ✅ **可访问性测试** - 使用 Testing Library 查询验证无障碍性

### 测试覆盖率

```
测试覆盖率: 100%
- 组件测试: 20+ 组件
- 页面测试: 3 个主要页面
- 测试用例: 150+ 个测试用例
```

### 测试示例

```typescript
// 组件单元测试示例
describe('ProductCard', () => {
  it('应该正确渲染产品信息', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Syltherine')).toBeInTheDocument();
    expect(screen.getByText('Rp 2.500.000')).toBeInTheDocument();
  });

  it('应该显示折扣标签', () => {
    render(<ProductCard product={mockDiscountProduct} />);
    expect(screen.getByText('-30%')).toBeInTheDocument();
  });
});

// 交互测试示例
describe('ContactForm', () => {
  it('应该验证必填字段', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    const submitButton = screen.getByRole('button', { name: /submit/i });
    await user.click(submitButton);
    
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });
});
```

### 运行测试

```bash
# 开发模式运行测试
npm test

# 使用可视化 UI
npm run test:ui

# CI 模式运行测试
npm run test:run
```

---

## 🎨 组件 API 文档

### 核心组件

#### Hero 组件

**用途**: 首页主横幅展示

```typescript
import { Hero } from './components/Hero';

<Hero />
```

**特性**:
- 大背景图片展示
- 响应式设计
- CTA 按钮交互

---

#### ProductGrid 组件

**用途**: 产品网格/列表展示

```typescript
import { ProductGrid } from './components/ProductGrid';

<ProductGrid 
  products={products}
  viewMode="grid"  // 'grid' | 'list'
  columns={4}      // 1-4 列
/>
```

**Props 接口**:

```typescript
interface ProductGridProps {
  products: Product[];           // 产品数组
  viewMode: 'grid' | 'list';    // 视图模式
  columns?: number;              // 网格列数 (默认: 4)
}
```

**特性**:
- 响应式网格布局
- 网格/列表视图切换
- 悬停效果
- 产品卡片复用

---

#### BrowseRange 组件

**用途**: 分类浏览展示

```typescript
import { BrowseRange } from './components/BrowseRange';

<BrowseRange />
```

**特性**:
- 3 列分类布局
- 分类图片和标题
- 响应式适配

---

#### ContactForm 组件

**用途**: 联系表单，包含验证

```typescript
import { ContactForm } from './components/ContactForm';

<ContactForm />
```

**特性**:
- 表单字段验证
- 实时错误提示
- 无障碍支持 (ARIA)
- 成功消息自动消失

**表单字段**:
- Name (必填，最少 2 字符)
- Email (必填，邮箱格式)
- Subject (可选)
- Message (必填，最少 10 字符)

---

#### FilterBar 组件

**用途**: 产品筛选和排序控制

```typescript
import { FilterBar } from './components/FilterBar';

<FilterBar
  viewMode={viewMode}
  onViewModeChange={setViewMode}
  sortBy={sortBy}
  onSortChange={setSortBy}
  perPage={perPage}
  onPerPageChange={setPerPage}
  totalResults={totalResults}
  currentRange={[start, end]}
  onFilterToggle={() => setShowFilter(!showFilter)}
/>
```

**Props 接口**:

```typescript
interface FilterBarProps {
  viewMode: ViewMode;                    // 视图模式
  onViewModeChange: (mode: ViewMode) => void;
  sortBy: SortOption;                    // 排序选项
  onSortChange: (sort: SortOption) => void;
  perPage: number;                       // 每页数量
  onPerPageChange: (num: number) => void;
  totalResults: number;                  // 总结果数
  currentRange: [number, number];        // 当前范围
  onFilterToggle: () => void;            // 筛选面板切换
}
```

---

#### Pagination 组件

**用途**: 分页导航

```typescript
import { Pagination } from './components/Pagination';

<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
/>
```

**Props 接口**:

```typescript
interface PaginationProps {
  currentPage: number;           // 当前页码（从 1 开始）
  totalPages: number;            // 总页数
  onPageChange: (page: number) => void;  // 页码变化回调
}
```

---

#### FeatureSection 组件

**用途**: 服务特色展示

```typescript
import { FeatureSection } from './components/FeatureSection';

<FeatureSection />
```

**特性**:
- 4 个特色卡片
- 图标和文字说明
- 响应式布局

---

### 类型定义

```typescript
// 产品类型
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  label?: string;
  discount?: number;
  isNew?: boolean;
  category?: string;
}

// 筛选选项
interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
}

// 排序选项
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

// 视图模式
type ViewMode = 'grid' | 'list';
```

---

## 🎯 开发指南

### 代码规范

#### 命名约定

```typescript
// 组件命名：PascalCase
export function ProductCard() { }

// 变量和函数：camelCase
const productList = [];
function handleClick() { }

// 常量：UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// 类型/接口：PascalCase
interface ProductCardProps { }
type ViewMode = 'grid' | 'list';
```

#### 组件结构

每个组件遵循统一的文件结构：

```
ComponentName/
├── ComponentName.tsx           # 组件实现
├── ComponentName.module.css    # 组件样式
├── ComponentName.test.tsx      # 组件测试
└── index.ts                    # 导出文件
```

#### 组件模板

```typescript
/**
 * ProductCard 组件
 * @description 展示单个产品信息的卡片
 */
import { useMemo } from 'react';
import styles from './ProductCard.module.css';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (id: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  // 计算折扣价格
  const discountedPrice = useMemo(() => {
    return product.discount 
      ? product.price * (1 - product.discount / 100)
      : product.price;
  }, [product.price, product.discount]);

  return (
    <div className={styles.card}>
      {/* 组件实现 */}
    </div>
  );
}
```

### 最佳实践

#### 1. 使用 TypeScript 严格模式

```typescript
// ✅ 好的做法
interface Props {
  name: string;
  age: number;
}

function Component({ name, age }: Props) {
  // ...
}

// ❌ 避免使用 any
function Component(props: any) {
  // ...
}
```

#### 2. 使用 Hooks 优化性能

```typescript
// ✅ 使用 useMemo 缓存计算结果
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);

// ✅ 使用 useCallback 缓存函数
const handleClick = useCallback(() => {
  // 处理点击
}, [dependencies]);
```

#### 3. CSS Modules 命名

```css
/* ✅ 使用 BEM 风格命名 */
.productCard { }
.productCard__image { }
.productCard__title { }
.productCard--featured { }

/* ❌ 避免通用命名 */
.card { }
.image { }
```

#### 4. 错误处理

```typescript
// ✅ 提供错误边界和友好提示
try {
  await fetchData();
} catch (error) {
  console.error('Failed to fetch data:', error);
  // 显示用户友好的错误消息
}
```

### 添加新组件

1. **创建组件目录**

```bash
mkdir -p src/components/NewComponent
```

2. **创建组件文件**

```bash
cd src/components/NewComponent
touch NewComponent.tsx
touch NewComponent.module.css
touch NewComponent.test.tsx
touch index.ts
```

3. **实现组件**

参考上面的组件模板实现你的组件。

4. **编写测试**

```typescript
import { render, screen } from '@testing-library/react';
import { NewComponent } from './NewComponent';

describe('NewComponent', () => {
  it('should render correctly', () => {
    render(<NewComponent />);
    expect(screen.getByRole('...')).toBeInTheDocument();
  });
});
```

5. **导出组件**

```typescript
// index.ts
export { NewComponent } from './NewComponent';
export type { NewComponentProps } from './NewComponent';
```

### 测试编写指南

#### 测试文件结构

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  // 渲染测试
  describe('Rendering', () => {
    it('should render correctly', () => {
      // ...
    });
  });

  // 交互测试
  describe('Interactions', () => {
    it('should handle click events', async () => {
      const user = userEvent.setup();
      // ...
    });
  });

  // Props 测试
  describe('Props', () => {
    it('should handle different props', () => {
      // ...
    });
  });
});
```

#### 测试最佳实践

```typescript
// ✅ 使用 Testing Library 查询优先级
// 1. getByRole (最优先)
const button = screen.getByRole('button', { name: /submit/i });

// 2. getByLabelText (表单元素)
const input = screen.getByLabelText(/name/i);

// 3. getByText (文本内容)
const heading = screen.getByText(/welcome/i);

// ❌ 避免使用 getByTestId (除非必要)
```

### 调试指南

#### 开发工具

```typescript
// 1. React DevTools
// 安装浏览器扩展查看组件树和 props

// 2. 控制台调试
console.log('Debug:', value);
console.table(array);

// 3. 断点调试
debugger; // 在需要的地方添加断点
```

#### 常见问题

<details>
<summary>🐛 组件不更新</summary>

检查依赖数组是否正确：

```typescript
// ❌ 缺少依赖
useEffect(() => {
  fetchData(id);
}, []); // 应该包含 id

// ✅ 正确的依赖
useEffect(() => {
  fetchData(id);
}, [id]);
```
</details>

<details>
<summary>🐛 样式不生效</summary>

确保正确导入 CSS Modules：

```typescript
// ✅ 正确导入
import styles from './Component.module.css';

// 使用
<div className={styles.container}>
```
</details>

---

## 🚀 部署和构建

### 生产环境构建

```bash
# 1. 构建生产版本
npm run build

# 2. 检查构建产物
ls -lh dist/

# 3. 本地预览构建
npm run preview
```

构建产物将输出到 `dist/` 目录，包含：
- `index.html` - 入口 HTML 文件
- `assets/` - 优化后的 JS、CSS 和静态资源
- 自动代码分割和压缩

### 部署平台

#### Vercel 部署（推荐）

```bash
# 1. 安装 Vercel CLI
npm install -g vercel

# 2. 登录 Vercel
vercel login

# 3. 部署项目
vercel

# 4. 部署到生产环境
vercel --prod
```

**Vercel 配置** (`vercel.json`):

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

#### Netlify 部署

```bash
# 1. 安装 Netlify CLI
npm install -g netlify-cli

# 2. 登录 Netlify
netlify login

# 3. 初始化项目
netlify init

# 4. 部署
netlify deploy --prod
```

**Netlify 配置** (`netlify.toml`):

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### GitHub Pages 部署

```bash
# 1. 安装 gh-pages
npm install -D gh-pages

# 2. 添加部署脚本到 package.json
"deploy": "npm run build && gh-pages -d dist"

# 3. 部署
npm run deploy
```

**配置 vite.config.ts**:

```typescript
export default defineConfig({
  base: '/furniro-e-commerce-demo/',  // 仓库名称
  // ...
});
```

### 环境变量配置

创建环境变量文件：

```bash
# .env.development（开发环境）
VITE_API_BASE_URL=http://localhost:3000
VITE_ENABLE_ANALYTICS=false

# .env.production（生产环境）
VITE_API_BASE_URL=https://api.furniro.com
VITE_ENABLE_ANALYTICS=true
```

在代码中使用：

```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

### 性能优化建议

#### 1. 代码分割

```typescript
// 使用动态导入进行路由级代码分割
const ShopPage = lazy(() => import('./pages/ShopPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
```

#### 2. 图片优化

```typescript
// 使用 WebP 格式
<img 
  src="image.webp" 
  alt="Product"
  loading="lazy"  // 懒加载
  decoding="async"  // 异步解码
/>
```

#### 3. 构建优化

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,  // 移除 console
      },
    },
  },
});
```

#### 4. 缓存策略

```typescript
// 使用 HTTP 缓存头
Cache-Control: public, max-age=31536000, immutable  // 静态资源
Cache-Control: no-cache  // HTML
```

### CI/CD 配置

#### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test:run
      
      - name: Run linting
        run: npm run lint
      
      - name: Build project
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

#### GitLab CI 示例

创建 `.gitlab-ci.yml`:

```yaml
image: node:18

stages:
  - test
  - build
  - deploy

cache:
  paths:
    - node_modules/

test:
  stage: test
  script:
    - npm ci
    - npm run lint
    - npm run test:run

build:
  stage: build
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 week

deploy:
  stage: deploy
  script:
    - npm install -g netlify-cli
    - netlify deploy --prod --dir=dist
  only:
    - main
```

### 监控和分析

#### 1. 性能监控

```typescript
// 使用 Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  console.log(metric);
  // 发送到分析服务
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

#### 2. 错误追踪

```typescript
// 使用 Sentry
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

#### 3. 分析工具

- **Google Analytics** - 用户行为分析
- **Hotjar** - 用户会话录制
- **Lighthouse** - 性能审计

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！无论是报告 bug、提出新功能建议，还是提交代码。

### 贡献流程

1. **Fork 项目**

```bash
# 点击 GitHub 上的 Fork 按钮
```

2. **克隆你的 Fork**

```bash
git clone https://github.com/YOUR_USERNAME/furniro-e-commerce-demo.git
cd furniro-e-commerce-demo
```

3. **创建特性分支**

```bash
git checkout -b feature/amazing-feature
# 或
git checkout -b fix/bug-description
```

4. **提交更改**

```bash
git add .
git commit -m "feat: add amazing feature"
```

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式（不影响功能）
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具相关

5. **推送到 GitHub**

```bash
git push origin feature/amazing-feature
```

6. **创建 Pull Request**

前往 GitHub 仓库页面，点击 "New Pull Request" 按钮。

### Pull Request 指南

#### PR 标题格式

```
feat: 添加产品搜索功能
fix: 修复购物车数量显示错误
docs: 更新 README 安装说明
```

#### PR 描述模板

```markdown
## 变更说明
简要描述这个 PR 的目的和内容

## 变更类型
- [ ] 新功能
- [ ] Bug 修复
- [ ] 文档更新
- [ ] 代码重构
- [ ] 性能优化
- [ ] 测试相关

## 测试
说明如何测试这些更改

## 截图（如适用）
添加相关截图

## 检查清单
- [ ] 代码遵循项目规范
- [ ] 已添加/更新测试
- [ ] 所有测试通过
- [ ] 已更新文档
- [ ] 无 TypeScript 错误
- [ ] 无 ESLint 警告
```

### Issue 指南

#### Bug 报告模板

```markdown
## Bug 描述
清晰简洁地描述 bug

## 重现步骤
1. 访问 '...'
2. 点击 '...'
3. 滚动到 '...'
4. 看到错误

## 期望行为
描述你期望发生什么

## 实际行为
描述实际发生了什么

## 截图
如果适用，添加截图

## 环境信息
- 浏览器: [例如 Chrome 120]
- 操作系统: [例如 Windows 11]
- Node 版本: [例如 18.17.0]

## 附加信息
其他相关信息
```

#### 功能请求模板

```markdown
## 功能描述
清晰简洁地描述你想要的功能

## 问题背景
这个功能解决了什么问题？

## 建议的解决方案
你期望如何实现这个功能？

## 备选方案
你是否考虑过其他方案？

## 附加信息
其他相关信息或截图
```

### 代码审查标准

在审查 Pull Request 时，我们关注以下方面：

#### 1. 代码质量
- ✅ 遵循项目代码规范
- ✅ 使用 TypeScript 类型
- ✅ 无 ESLint 警告
- ✅ 代码可读性好

#### 2. 功能完整性
- ✅ 实现了所有需求
- ✅ 处理了边界情况
- ✅ 有适当的错误处理

#### 3. 测试覆盖
- ✅ 添加了单元测试
- ✅ 测试覆盖关键路径
- ✅ 所有测试通过

#### 4. 性能影响
- ✅ 无不必要的重渲染
- ✅ 使用了适当的优化
- ✅ 无性能回归

#### 5. 文档更新
- ✅ 更新了相关文档
- ✅ 添加了必要的注释
- ✅ 更新了 README（如需要）

### 开发工作流

```bash
# 1. 同步最新代码
git checkout main
git pull upstream main

# 2. 创建新分支
git checkout -b feature/my-feature

# 3. 开发和测试
npm run dev
npm test

# 4. 提交更改
git add .
git commit -m "feat: add my feature"

# 5. 推送到 GitHub
git push origin feature/my-feature

# 6. 创建 Pull Request
```

### 社区行为准则

- 🤝 **尊重** - 尊重所有贡献者
- 💬 **友善** - 友好和建设性的沟通
- 🎯 **专注** - 关注项目目标
- 🌟 **积极** - 保持积极的态度
- 📚 **学习** - 愿意学习和分享

---

## 📝 更新日志

### [未发布]

#### 已完成
- ✅ 首页 (Landing Page) 完整实现
- ✅ 商店页面 (Shop Page) 完整实现
- ✅ 联系页面 (Contact Page) 完整实现
- ✅ 响应式设计适配
- ✅ 100% 测试覆盖率
- ✅ Hash 路由导航

#### 计划中
- ⏳ 产品详情页面
- ⏳ 购物车功能
- ⏳ 用户认证
- ⏳ 订单结账流程
- ⏳ React Router 集成
- ⏳ 后端 API 集成
- ⏳ 状态管理（Redux/Zustand）
- ⏳ 国际化支持

---

## 📚 相关资源

### 官方文档

- [React 文档](https://react.dev/) - React 官方文档
- [TypeScript 文档](https://www.typescriptlang.org/docs/) - TypeScript 官方文档
- [Vite 文档](https://vitejs.dev/) - Vite 官方文档
- [Vitest 文档](https://vitest.dev/) - Vitest 测试框架文档
- [Testing Library](https://testing-library.com/) - React Testing Library 文档

### 设计资源

- [Figma 设计文件](#) - 项目设计源文件
- [设计系统文档](./docs/design-system.md) - 内部设计系统指南

### 学习资源

- [React Patterns](https://reactpatterns.com/) - React 设计模式
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) - TS 手册
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library) - 测试最佳实践

---

## ❓ 常见问题 (FAQ)

<details>
<summary><strong>如何更改开发服务器端口？</strong></summary>

在 `package.json` 中修改 dev 脚本：

```json
"dev": "vite --port 3000"
```

或在命令行中指定：

```bash
npm run dev -- --port 3000
```
</details>

<details>
<summary><strong>如何添加新的页面路由？</strong></summary>

1. 在 `src/pages/` 创建新页面组件
2. 在 `App.tsx` 中添加路由逻辑：

```typescript
const [currentPage, setCurrentPage] = useState('home');

// 在 JSX 中添加条件渲染
{currentPage === 'new-page' && <NewPage />}
```

3. 在 Header 组件中添加导航链接
</details>

<details>
<summary><strong>如何从 Figma 下载资源？</strong></summary>

1. 获取 Figma API 令牌
2. 配置环境变量
3. 运行下载脚本：

```bash
node scripts/download-figma-assets.js
```
</details>

<details>
<summary><strong>为什么测试失败？</strong></summary>

常见原因：
1. 依赖未安装：运行 `npm install`
2. 环境不匹配：检查 Node.js 版本
3. 缓存问题：运行 `npm run clean` 清除缓存
4. 快照过期：运行 `npm test -- -u` 更新快照
</details>

<details>
<summary><strong>如何配置代码编辑器？</strong></summary>

推荐 VS Code 配置（`.vscode/settings.json`）：

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib"
}
```
</details>

---

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

## 👥 作者和致谢

### 作者

- **Your Name** - *初始开发* - [GitHub](https://github.com/your-username)

### 贡献者

感谢所有为这个项目做出贡献的开发者！

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- 贡献者列表 -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

### 致谢

- 感谢 [React](https://reactjs.org/) 团队提供优秀的 UI 框架
- 感谢 [Vite](https://vitejs.dev/) 团队提供极速的构建工具
- 感谢所有开源贡献者
- 设计灵感来自 [Furniro Figma](https://www.figma.com/)

---

## 📞 联系方式

- 项目主页: [GitHub Repository](https://github.com/your-username/furniro-e-commerce-demo)
- 问题反馈: [GitHub Issues](https://github.com/your-username/furniro-e-commerce-demo/issues)
- 功能建议: [GitHub Discussions](https://github.com/your-username/furniro-e-commerce-demo/discussions)
- 电子邮件: your.email@example.com

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给它一个星标！**

Made with ❤️ by [Your Name](https://github.com/your-username)

[返回顶部](#furniro-)

</div>
