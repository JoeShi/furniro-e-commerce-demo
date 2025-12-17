# 架构设计

## 系统架构

Furniro 采用现代化的前端架构，基于组件化设计思想，实现模块化、可维护和可扩展的代码结构。

### 架构特点

- **组件化设计**: 所有 UI 元素都封装为独立的 React 组件
- **类型安全**: 使用 TypeScript 确保编译时类型检查
- **CSS Modules**: 组件级作用域样式，避免样式冲突
- **测试驱动**: 每个组件都配有完整的单元测试
- **响应式设计**: 移动优先的响应式布局策略

### 技术架构层次

```
┌─────────────────────────────────────────┐
│           用户界面层 (UI Layer)          │
│         React Components + CSS          │
├─────────────────────────────────────────┤
│         业务逻辑层 (Logic Layer)         │
│    State Management + Event Handlers    │
├─────────────────────────────────────────┤
│          数据层 (Data Layer)            │
│      Constants + Types + Mock Data      │
├─────────────────────────────────────────┤
│         构建层 (Build Layer)            │
│      Vite + TypeScript + ESLint         │
└─────────────────────────────────────────┘
```

## 目录结构

### 完整目录树

```
furniro-e-commerce-demo/
├── src/                          # 应用源代码
│   ├── assets/                   # 静态资源（图片、图标）
│   │   └── images.ts            # 图片资源导出
│   ├── components/               # React 组件（按功能分类）
│   │   ├── Header/              # 导航头部（共享）
│   │   │   ├── Header.tsx
│   │   │   ├── Header.module.css
│   │   │   ├── Header.test.tsx
│   │   │   └── index.ts
│   │   ├── Hero/                # 英雄区块（首页）
│   │   │   ├── Hero.tsx
│   │   │   ├── Hero.module.css
│   │   │   ├── Hero.test.tsx
│   │   │   └── index.ts
│   │   ├── BrowseRange/         # 分类浏览区（首页）
│   │   │   ├── BrowseRange.tsx
│   │   │   ├── CategoryCard.tsx
│   │   │   ├── BrowseRange.module.css
│   │   │   ├── BrowseRange.test.tsx
│   │   │   └── index.ts
│   │   ├── Products/            # 产品列表区（首页）
│   │   │   ├── Products.tsx
│   │   │   ├── ProductCard.tsx
│   │   │   ├── Products.module.css
│   │   │   ├── ProductCard.module.css
│   │   │   ├── Products.test.tsx
│   │   │   ├── ProductCard.test.tsx
│   │   │   └── index.ts
│   │   ├── Inspiration/         # 灵感展示区（首页）
│   │   │   ├── Inspiration.tsx
│   │   │   ├── Inspiration.module.css
│   │   │   ├── Inspiration.test.tsx
│   │   │   └── index.ts
│   │   ├── ShareSetup/          # 分享/画廊区（首页）
│   │   │   ├── ShareSetup.tsx
│   │   │   ├── ShareSetup.module.css
│   │   │   ├── ShareSetup.test.tsx
│   │   │   └── index.ts
│   │   ├── PageBanner/          # 页面横幅（商店页）
│   │   │   ├── PageBanner.tsx
│   │   │   ├── PageBanner.module.css
│   │   │   ├── PageBanner.test.tsx
│   │   │   └── index.ts
│   │   ├── FilterBar/           # 筛选控制栏（商店页）
│   │   │   ├── FilterBar.tsx
│   │   │   ├── FilterBar.module.css
│   │   │   ├── FilterBar.test.tsx
│   │   │   └── index.ts
│   │   ├── FilterPanel/         # 侧滑筛选面板（商店页）
│   │   │   ├── FilterPanel.tsx
│   │   │   ├── FilterPanel.module.css
│   │   │   ├── FilterPanel.test.tsx
│   │   │   └── index.ts
│   │   ├── ProductGrid/         # 产品网格/列表（商店页）
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── ProductGrid.module.css
│   │   │   ├── ProductGrid.test.tsx
│   │   │   └── index.ts
│   │   ├── Pagination/          # 分页导航（商店页）
│   │   │   ├── Pagination.tsx
│   │   │   ├── Pagination.module.css
│   │   │   ├── Pagination.test.tsx
│   │   │   └── index.ts
│   │   ├── FeatureSection/      # 特色服务区（商店页）
│   │   │   ├── FeatureSection.tsx
│   │   │   ├── FeatureSection.module.css
│   │   │   ├── FeatureSection.test.tsx
│   │   │   └── index.ts
│   │   ├── FeatureCard/         # 特色卡片（商店页）
│   │   │   ├── FeatureCard.tsx
│   │   │   ├── FeatureCard.module.css
│   │   │   ├── FeatureCard.test.tsx
│   │   │   └── index.ts
│   │   ├── ContactContent/      # 联系内容容器（联系页）
│   │   │   ├── ContactContent.tsx
│   │   │   ├── ContactContent.module.css
│   │   │   ├── ContactContent.test.tsx
│   │   │   └── index.ts
│   │   ├── ContactInfo/         # 联系信息面板（联系页）
│   │   │   ├── ContactInfo.tsx
│   │   │   ├── ContactInfo.module.css
│   │   │   ├── ContactInfo.test.tsx
│   │   │   └── index.ts
│   │   ├── ContactForm/         # 联系表单（联系页）
│   │   │   ├── ContactForm.tsx
│   │   │   ├── ContactForm.module.css
│   │   │   ├── ContactForm.test.tsx
│   │   │   └── index.ts
│   │   └── Footer/              # 页脚（共享）
│   │       ├── Footer.tsx
│   │       ├── Footer.module.css
│   │       ├── Footer.test.tsx
│   │       └── index.ts
│   ├── constants/                # 应用常量
│   │   ├── products.ts          # 产品数据
│   │   ├── features.ts          # 特色服务数据
│   │   └── contact.ts           # 联系信息数据
│   ├── pages/                    # 页面级组件
│   │   ├── LandingPage.tsx      # 首页
│   │   ├── LandingPage.test.tsx
│   │   ├── ShopPage.tsx         # 商店页
│   │   ├── ShopPage.test.tsx
│   │   ├── ContactPage.tsx      # 联系页
│   │   ├── ContactPage.test.tsx
│   │   └── index.ts
│   ├── test/                     # 测试配置和工具
│   │   └── setup.ts             # Vitest 配置文件
│   ├── types/                    # TypeScript 类型定义
│   │   └── index.ts             # 共享类型（Product、SortOption 等）
│   ├── App.tsx                   # 根应用组件
│   ├── App.css                   # 应用组件样式
│   ├── main.tsx                  # 应用入口点
│   ├── index.css                 # 全局样式
│   └── vite-env.d.ts            # Vite 环境类型定义
├── public/                       # 公共静态资源（原样提供）
│   └── assets/                   # 从 Figma 下载的资源
│       ├── icons/               # 图标资源
│       └── images/              # 图片资源
├── docs/                         # 技术文档（当前目录）
├── scripts/                      # 构建和工具脚本
│   └── download-figma-assets.js # Figma 资源下载器
├── dist/                         # 生产构建输出（自动生成）
├── node_modules/                 # 依赖包（自动生成）
├── index.html                    # HTML 入口点
├── vite.config.ts               # Vite 配置
├── vitest.config.ts             # Vitest 配置
├── eslint.config.js             # ESLint 配置
├── tsconfig.json                # TypeScript 根配置
├── tsconfig.app.json            # TypeScript 应用配置
├── tsconfig.node.json           # TypeScript Node 配置
├── package.json                 # 项目依赖和脚本
└── package-lock.json            # 依赖锁定文件
```

### 目录说明

#### src/ - 源代码目录

**assets/** - 静态资源管理
- 存放需要在代码中导入的静态资源
- 通过 Vite 处理和优化
- 导出模块便于类型检查

**components/** - 组件目录
- 按功能特性组织组件
- 每个组件独立目录
- 包含组件、样式、测试和导出

**pages/** - 页面组件
- 页面级组件（路由对应的顶层组件）
- 组合多个业务组件
- 处理页面级状态和逻辑

**constants/** - 常量数据
- 产品数据
- 配置信息
- 模拟数据

**types/** - 类型定义
- 共享的 TypeScript 接口和类型
- 集中管理类型定义
- 避免类型重复

**test/** - 测试工具
- 测试配置
- 测试工具函数
- 测试数据工厂

#### public/ - 公共资源目录

- 直接通过 URL 访问的静态资源
- 不经过 Vite 处理
- 从 Figma 下载的设计资源

#### 配置文件

- **vite.config.ts**: Vite 构建工具配置
- **vitest.config.ts**: 测试框架配置
- **eslint.config.js**: 代码检查配置
- **tsconfig.*.json**: TypeScript 编译配置
- **package.json**: 项目元信息和依赖

## 组件结构模式

每个组件遵循一致的文件组织模式：

```
ComponentName/
├── ComponentName.tsx           # 主组件文件
├── ComponentName.module.css   # CSS Modules 样式
├── ComponentName.test.tsx     # Vitest 单元测试
└── index.ts                   # 桶导出（Barrel Export）
```

### 示例：Header 组件

```
Header/
├── Header.tsx              # Header 组件实现
├── Header.module.css       # Header 样式
├── Header.test.tsx         # Header 测试
└── index.ts                # 导出 Header
```

**index.ts** 内容：
```typescript
export { Header } from './Header';
export type { HeaderProps } from './Header';
```

## 数据流模式

### 单向数据流

```
┌──────────────┐
│  Page 组件    │  (状态管理)
└──────┬───────┘
       │ props
       ▼
┌──────────────┐
│ 业务组件      │  (展示和交互)
└──────┬───────┘
       │ props
       ▼
┌──────────────┐
│ 基础组件      │  (纯展示)
└──────────────┘
```

### 状态管理策略

#### 1. 本地状态（useState）

用于组件内部的 UI 状态：

```typescript
// 示例：表单输入状态
const [formData, setFormData] = useState<ContactFormData>({
  name: '',
  email: '',
  subject: '',
  message: ''
});
```

#### 2. 派生状态（useMemo）

从现有状态计算得出的值：

```typescript
// 示例：筛选和排序后的产品列表
const filteredProducts = useMemo(() => {
  return products
    .filter(product => matchesFilters(product, filters))
    .sort((a, b) => sortProducts(a, b, sortBy));
}, [products, filters, sortBy]);
```

#### 3. 事件处理（useCallback）

记忆化的事件处理函数：

```typescript
// 示例：表单提交处理
const handleSubmit = useCallback((e: React.FormEvent) => {
  e.preventDefault();
  // 处理逻辑
}, [dependencies]);
```

#### 4. 副作用（useEffect）

处理副作用（路由、事件监听等）：

```typescript
// 示例：监听 Hash 路由变化
useEffect(() => {
  const handleHashChange = () => {
    setCurrentPage(getPageFromHash());
  };
  
  window.addEventListener('hashchange', handleHashChange);
  return () => window.removeEventListener('hashchange', handleHashChange);
}, []);
```

### Props 传递模式

#### 向下传递数据

```typescript
// 父组件
<ProductGrid 
  products={products}
  viewMode={viewMode}
/>

// 子组件
interface ProductGridProps {
  products: Product[];
  viewMode: ViewMode;
}
```

#### 向上传递事件

```typescript
// 父组件
<FilterBar 
  onSortChange={handleSortChange}
  onViewChange={handleViewChange}
/>

// 子组件
interface FilterBarProps {
  onSortChange: (sort: SortOption) => void;
  onViewChange: (view: ViewMode) => void;
}
```

## 路由设计

### Hash 路由系统

应用当前使用简单的 Hash 路由实现：

```typescript
type Page = 'home' | 'shop' | 'contact';

// URL Hash 映射到页面
const getPageFromHash = (): Page => {
  const hash = window.location.hash.slice(1);
  if (hash === 'shop') return 'shop';
  if (hash === 'contact') return 'contact';
  return 'home';
};

// 监听路由变化
useEffect(() => {
  const handleHashChange = () => {
    setCurrentPage(getPageFromHash());
  };
  
  window.addEventListener('hashchange', handleHashChange);
  return () => window.removeEventListener('hashchange', handleHashChange);
}, []);
```

### 路由表

| URL Hash      | 页面         | 组件           |
|---------------|-------------|----------------|
| `/` 或 `#home` | 首页        | `<LandingPage>` |
| `#shop`       | 商店页面     | `<ShopPage>`   |
| `#contact`    | 联系页面     | `<ContactPage>` |

### 导航实现

```typescript
// 链接方式
<a href="#shop">Shop</a>

// 编程式导航
window.location.hash = '#shop';
```

### 路由升级计划

未来计划迁移到 React Router 以支持：

- History API（URL 路径而非 Hash）
- 嵌套路由
- 路由参数
- 路由守卫
- 代码分割（懒加载）

## 代码组织规范

### 文件命名约定

- **组件文件**: 使用 `.tsx` 扩展名
- **样式文件**: 使用 `.module.css` 扩展名（CSS Modules）
- **测试文件**: 使用 `.test.tsx` 扩展名
- **类型定义**: 集中在 `src/types/index.ts`
- **导出模块**: 每个组件目录包含 `index.ts`

### 导入顺序规范

```typescript
// 1. React 和第三方库
import { useState, useEffect } from 'react';

// 2. 类型定义
import type { Product, ViewMode } from '../../types';

// 3. 组件
import { ProductCard } from '../Products';

// 4. 样式（最后导入）
import styles from './ProductGrid.module.css';
```

### 组件编写规范

```typescript
/**
 * 组件说明（中文）
 * 
 * @param props - 组件属性
 * @returns JSX 元素
 * 
 * @example
 * <ComponentName prop="value" />
 */
export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // 1. Hooks
  const [state, setState] = useState(initialValue);
  
  // 2. 派生状态
  const derivedValue = useMemo(() => {
    return computeValue(state);
  }, [state]);
  
  // 3. 事件处理
  const handleEvent = useCallback(() => {
    // 处理逻辑
  }, [dependencies]);
  
  // 4. 副作用
  useEffect(() => {
    // 副作用逻辑
    return () => {
      // 清理逻辑
    };
  }, [dependencies]);
  
  // 5. 渲染
  return (
    <div className={styles.container}>
      {/* JSX 内容 */}
    </div>
  );
}
```

## 构建流程

### 开发构建流程

```
源代码 (*.tsx, *.ts, *.css)
    ↓
TypeScript 类型检查
    ↓
Vite Dev Server
    ↓
浏览器（带 HMR）
```

### 生产构建流程

```
源代码 (*.tsx, *.ts, *.css)
    ↓
TypeScript 编译 (tsc -b)
    ↓
Vite 构建优化
    ├── 代码分割
    ├── Tree Shaking
    ├── 压缩优化
    └── 资源哈希
    ↓
dist/ 目录输出
```

### 构建产物

```
dist/
├── assets/
│   ├── index-[hash].js      # 主应用 JS（含 React）
│   ├── index-[hash].css     # 主应用 CSS
│   └── [component]-[hash].js # 代码分割块
├── assets/                  # 静态资源（图片、图标）
└── index.html              # HTML 入口
```

## 性能优化策略

### 1. 代码分割

```typescript
// 未来可使用 React.lazy 进行路由级代码分割
const ShopPage = lazy(() => import('./pages/ShopPage'));
```

### 2. 计算优化

```typescript
// 使用 useMemo 避免重复计算
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);
```

### 3. 渲染优化

```typescript
// 使用 useCallback 避免子组件不必要的重渲染
const handleClick = useCallback(() => {
  // 处理逻辑
}, [dependencies]);
```

### 4. 资源优化

- 图片懒加载
- CSS Modules 作用域隔离
- Vite 自动代码分割
- Tree Shaking 移除未使用代码

### 5. 构建优化

- 生产环境压缩代码
- 资源文件名哈希（缓存优化）
- Gzip 压缩
- Source Map（可选）

## 扩展性设计

### 添加新页面

1. 在 `src/pages/` 创建页面组件
2. 在 `App.tsx` 添加路由映射
3. 在 `Header.tsx` 添加导航链接
4. 编写页面组件测试

### 添加新组件

1. 在 `src/components/` 创建组件目录
2. 创建组件文件、样式和测试
3. 添加 `index.ts` 导出
4. 在需要的地方导入使用

### 添加新类型

1. 在 `src/types/index.ts` 定义类型
2. 添加 JSDoc 注释
3. 在组件中导入使用

### 集成后端 API

1. 创建 `src/services/` 目录
2. 添加 API 客户端
3. 定义请求/响应类型
4. 在组件中使用异步数据

---

**上一篇**: [项目概述](./01-project-overview.md)  
**下一篇**: [组件文档](./03-components/)
