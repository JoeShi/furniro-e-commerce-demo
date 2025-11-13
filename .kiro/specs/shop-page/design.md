# 设计文档

## 概述

Shop 页面是一个完整的产品浏览界面，允许用户查看、筛选、排序和浏览家具产品目录。该页面采用组件化架构，复用现有的 Header 和 Footer 组件，并引入新的组件来处理产品展示、筛选、排序和分页功能。

### 设计目标

1. **可复用性**: 复用现有组件（Header、Footer、ProductCard）
2. **可维护性**: 清晰的组件层次结构和职责分离
3. **响应式**: 支持多种屏幕尺寸的自适应布局
4. **性能**: 优化产品列表渲染和图片加载
5. **可扩展性**: 易于添加新的筛选和排序选项

## 架构

### 页面结构

```
ShopPage
├── Header (复用)
├── PageBanner
│   ├── 背景图片层
│   ├── 标题 "Shop"
│   └── 面包屑导航
├── FilterBar
│   ├── 筛选按钮
│   ├── 视图切换
│   ├── 结果计数器
│   ├── 显示数量选择器
│   └── 排序选择器
├── ProductGrid
│   └── ProductCard[] (复用)
├── Pagination
│   ├── 页码按钮
│   └── Next 按钮
├── FeatureSection
│   └── FeatureCard[]
└── Footer (复用)
```

### 数据流

```
ShopPage (状态管理)
    ↓
    ├─→ FilterBar (接收筛选/排序状态，触发更新)
    ├─→ ProductGrid (接收筛选后的产品列表)
    └─→ Pagination (接收分页状态，触发页面切换)
```

## 组件和接口

### 1. ShopPage 组件

**职责**: 主页面容器，管理产品列表状态、筛选、排序和分页逻辑

**状态管理**:
```typescript
interface ShopPageState {
  products: Product[];           // 所有产品
  filteredProducts: Product[];   // 筛选后的产品
  currentPage: number;           // 当前页码
  productsPerPage: number;       // 每页显示数量
  sortBy: SortOption;            // 排序选项
  viewMode: 'grid' | 'list';     // 视图模式
  filterOpen: boolean;           // 筛选面板是否打开
}
```

**Props**:
```typescript
interface ShopPageProps {
  className?: string;
}
```

### 2. PageBanner 组件

**职责**: 显示页面标题和面包屑导航

**Props**:
```typescript
interface PageBannerProps {
  title: string;                 // 页面标题
  breadcrumbs: Breadcrumb[];     // 面包屑路径
  backgroundImage: string;       // 背景图片 URL
}

interface Breadcrumb {
  label: string;
  path?: string;                 // 可选，如果没有则不可点击
}
```

**样式规范**:
- 高度: 316px
- 背景图片: 50% 不透明度，3px 模糊
- 标题字体: Poppins Medium 48px
- 面包屑字体: Poppins Medium/Light 16px

### 3. FilterBar 组件

**职责**: 提供筛选、排序和视图切换控件

**Props**:
```typescript
interface FilterBarProps {
  onFilterClick: () => void;
  onViewChange: (view: 'grid' | 'list') => void;
  onShowChange: (count: number) => void;
  onSortChange: (sort: SortOption) => void;
  currentView: 'grid' | 'list';
  productsPerPage: number;
  sortBy: SortOption;
  totalResults: number;
  currentStart: number;
  currentEnd: number;
}

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';
```

**样式规范**:
- 高度: 100px
- 背景色: #F9F1E7
- 字体: Poppins Regular 20px (标签), 16px (结果计数)
- 图标尺寸: 24-28px

### 4. ProductGrid 组件

**职责**: 以网格或列表形式展示产品卡片

**Props**:
```typescript
interface ProductGridProps {
  products: Product[];
  viewMode: 'grid' | 'list';
  className?: string;
}
```

**布局规范**:
- 网格模式: 4 列，间距 32px
- 列表模式: 1 列，每行显示完整产品信息
- 响应式断点:
  - < 1024px: 3 列
  - < 768px: 2 列
  - < 640px: 1 列

### 5. Pagination 组件

**职责**: 提供页面导航控件

**Props**:
```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
```

**样式规范**:
- 按钮尺寸: 60px × 60px (页码), 98px × 60px (Next)
- 当前页背景色: #B88E2F (Primary)
- 默认背景色: #F9F1E7
- 字体: Poppins Regular 20px

### 6. FeatureSection 组件

**职责**: 展示四个关键服务特性

**Props**:
```typescript
interface FeatureSectionProps {
  className?: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}
```

**样式规范**:
- 背景色: #FAF3EA
- 内边距: 100px 垂直
- 图标尺寸: 60px × 60px
- 标题字体: Poppins SemiBold 25px (#242424)
- 描述字体: Poppins Medium 20px (#898989)

### 7. FeatureCard 组件

**职责**: 显示单个服务特性

**Props**:
```typescript
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}
```

## 数据模型

### 扩展现有 Product 类型

现有的 Product 类型已经满足需求，无需修改：

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  label?: {
    type: 'new' | 'discount';
    value?: string;
  };
}
```

### 新增类型定义

```typescript
// 排序选项
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

// 视图模式
type ViewMode = 'grid' | 'list';

// 面包屑项
interface Breadcrumb {
  label: string;
  path?: string;
}

// 特色服务
interface Feature {
  icon: string;
  title: string;
  description: string;
}
```

## 错误处理

### 1. 产品加载失败

```typescript
try {
  // 加载产品数据
} catch (error) {
  // 显示错误消息
  // 提供重试选项
}
```

### 2. 图片加载失败

- 使用占位符图片
- 显示产品名称作为替代

### 3. 分页越界

- 自动重定向到第一页或最后一页
- 显示友好的错误提示

### 4. 无搜索结果

- 显示"未找到产品"消息
- 提供清除筛选器的选项

## 测试策略

### 单元测试

1. **ShopPage 组件**
   - 正确渲染所有子组件
   - 状态管理逻辑正确
   - 筛选和排序功能正常

2. **FilterBar 组件**
   - 所有控件正确渲染
   - 事件处理器正确触发
   - 结果计数器显示正确

3. **ProductGrid 组件**
   - 网格和列表视图正确切换
   - 响应式布局正常工作
   - 产品卡片正确渲染

4. **Pagination 组件**
   - 页码按钮正确生成
   - 当前页高亮显示
   - 页面切换功能正常
   - 边界情况处理正确

5. **FeatureSection 组件**
   - 所有特性卡片正确渲染
   - 图标和文本正确显示

### 集成测试

1. **筛选和排序流程**
   - 用户选择筛选选项
   - 产品列表正确更新
   - 分页重置到第一页

2. **分页流程**
   - 用户点击页码
   - 产品列表更新
   - URL 参数更新（如果实现）

3. **视图切换流程**
   - 用户切换视图模式
   - 布局正确更新
   - 产品数据保持一致

### 响应式测试

- 测试所有断点（640px, 768px, 1024px）
- 验证布局在不同屏幕尺寸下的表现
- 确保触摸设备上的交互正常

## 性能优化

### 1. 图片优化

- 使用适当的图片尺寸
- 实现懒加载
- 使用 WebP 格式（带降级方案）

### 2. 列表渲染优化

- 使用虚拟滚动（如果产品数量很大）
- 实现分页以减少 DOM 节点数量
- 使用 React.memo 避免不必要的重渲染

### 3. 状态管理优化

- 使用 useMemo 缓存筛选和排序结果
- 使用 useCallback 缓存事件处理器
- 避免不必要的状态更新

### 4. 代码分割

- 按路由分割代码
- 懒加载非关键组件

## 可访问性

### 1. 语义化 HTML

- 使用适当的 HTML5 标签（section, nav, button）
- 为图片提供 alt 文本
- 使用 aria-label 增强可访问性

### 2. 键盘导航

- 所有交互元素可通过键盘访问
- 实现合理的 tab 顺序
- 提供键盘快捷键（可选）

### 3. 屏幕阅读器支持

- 使用 aria-live 区域通知内容更新
- 为复杂控件提供 aria 属性
- 确保所有文本内容可读

### 4. 颜色对比度

- 确保文本和背景的对比度符合 WCAG AA 标准
- 不仅依赖颜色传达信息

## 设计系统

### 颜色

从 Figma 提取的颜色变量：

```css
--color-primary: #B88E2F;
--color-light-bg: #F4F5F7;
--color-gray-1: #3A3A3A;
--color-gray-3: #898989;
--color-gray-4: #B0B0B0;
--color-white: #FFFFFF;
--color-red-accents: #E97171;
--color-green-accents: #2EC1AC;
--color-banner-bg: #F9F1E7;
--color-feature-bg: #FAF3EA;
```

### 字体

```css
--font-family: 'Poppins', sans-serif;

/* 字重 */
--font-light: 300;
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;

/* 字号 */
--font-size-48: 48px;  /* 页面标题 */
--font-size-25: 25px;  /* 特性标题 */
--font-size-20: 20px;  /* 控件标签、特性描述 */
--font-size-16: 16px;  /* 面包屑、结果计数 */
```

### 间距

```css
--spacing-xs: 8px;
--spacing-sm: 16px;
--spacing-md: 24px;
--spacing-lg: 32px;
--spacing-xl: 48px;
--spacing-2xl: 64px;
--spacing-3xl: 100px;
```

### 断点

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1440px;
```

## 实现注意事项

### 1. 复用现有组件

- Header 组件: 直接导入使用
- Footer 组件: 直接导入使用
- ProductCard 组件: 直接导入使用，可能需要添加列表视图样式

### 2. CSS Modules

- 每个组件使用独立的 CSS Module 文件
- 遵循现有的命名约定
- 使用 BEM 命名方式（如果适用）

### 3. TypeScript 严格模式

- 所有组件和函数都要有类型定义
- 避免使用 any 类型
- 使用接口定义 Props 和 State

### 4. 资源管理

- 图标和图片存储在 `public/assets/` 目录
- 使用 Figma MCP 提供的 localhost URL 作为临时资源
- 最终需要下载并存储到项目中

### 5. 路由集成

- 如果使用 React Router，需要配置 `/shop` 路由
- 考虑 URL 参数来保存筛选和分页状态
- 实现浏览器后退/前进功能

## Mermaid 图表

### 组件层次结构

```mermaid
graph TD
    A[ShopPage] --> B[Header]
    A --> C[PageBanner]
    A --> D[FilterBar]
    A --> E[ProductGrid]
    A --> F[Pagination]
    A --> G[FeatureSection]
    A --> H[Footer]
    
    E --> I[ProductCard]
    E --> J[ProductCard]
    E --> K[ProductCard]
    
    G --> L[FeatureCard]
    G --> M[FeatureCard]
    G --> N[FeatureCard]
    G --> O[FeatureCard]
```

### 数据流

```mermaid
sequenceDiagram
    participant User
    participant FilterBar
    participant ShopPage
    participant ProductGrid
    
    User->>FilterBar: 选择排序选项
    FilterBar->>ShopPage: onSortChange(sortOption)
    ShopPage->>ShopPage: 更新 sortBy 状态
    ShopPage->>ShopPage: 重新计算 filteredProducts
    ShopPage->>ProductGrid: 传递新的 products
    ProductGrid->>User: 显示排序后的产品
```

### 状态管理流程

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Loaded: 产品加载成功
    Loading --> Error: 加载失败
    
    Loaded --> Filtering: 应用筛选
    Filtering --> Loaded: 筛选完成
    
    Loaded --> Sorting: 应用排序
    Sorting --> Loaded: 排序完成
    
    Loaded --> Paginating: 切换页面
    Paginating --> Loaded: 页面切换完成
    
    Error --> Loading: 重试
```
