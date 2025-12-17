# 项目概述

## 项目简介

Furniro 是一个现代化的家具电商平台，采用最新的前端技术栈构建。项目专注于提供优质的用户体验、视觉设计和高性能的产品浏览功能。

### 项目目标

- 构建一个现代化、高性能的家具电商平台
- 提供直观的产品浏览和筛选体验
- 实现响应式设计，支持多设备访问
- 确保代码质量和可维护性

### 项目特点

- ✨ 现代化的 UI 设计
- 🚀 快速的页面加载和响应
- 📱 完整的响应式布局
- ♿ 良好的可访问性
- 🧪 完善的测试覆盖
- 📦 模块化的组件架构

## 技术栈

### 核心技术

#### React 19.2
- **用途**: UI 框架
- **特性**: 
  - 使用最新的 React 19 特性
  - 函数组件和 Hooks
  - 虚拟 DOM 优化
  - 并发渲染支持

#### TypeScript 5.9
- **用途**: 类型安全的 JavaScript 超集
- **配置**: 严格类型检查模式
- **优势**:
  - 编译时类型检查
  - 更好的 IDE 支持
  - 减少运行时错误
  - 提高代码可维护性

#### Vite 7.2
- **用途**: 构建工具和开发服务器
- **特性**:
  - 极速的 HMR（热模块替换）
  - 原生 ES 模块支持
  - 优化的构建输出
  - 开箱即用的 TypeScript 支持

### React 开发模式

项目采用以下 React 模式和实践：

- **函数组件**: 所有组件使用函数式写法
- **Hooks 使用**:
  - `useState` - 本地状态管理
  - `useMemo` - 计算值优化和性能提升
  - `useCallback` - 事件处理器记忆化
  - `useEffect` - 副作用处理（路由、事件监听）
- **组件组合**: 通过组件组合构建复杂 UI
- **Props 传递**: 使用 Props 进行数据传递
- **CSS Modules**: 组件级作用域样式

### 测试框架

#### Vitest 4.0
- **用途**: 快速的单元测试框架
- **特性**:
  - 与 Vite 原生集成
  - 兼容 Jest API
  - 快速的测试执行
  - Watch 模式支持

#### @testing-library/react 16.3
- **用途**: React 组件测试工具
- **特性**:
  - 以用户为中心的测试方法
  - 可访问性优先查询
  - 异步工具支持

#### @testing-library/jest-dom 6.9
- **用途**: 自定义 DOM 断言匹配器
- **特性**:
  - 更具描述性的断言
  - 提高测试可读性

#### @testing-library/user-event 14.6
- **用途**: 模拟用户交互
- **特性**:
  - 真实的用户行为模拟
  - 完整的事件序列

#### jsdom 27.1
- **用途**: Node.js 的 DOM 实现
- **用途**: 在测试环境中模拟浏览器 DOM

#### fast-check 4.3
- **用途**: 属性测试库
- **特性**:
  - 生成随机测试数据
  - 发现边界情况

### 测试模式

- **并置测试文件**: `.test.tsx` 文件与组件放在同一目录
- **全面的测试覆盖**: 所有组件都有测试
- **单元测试**: 独立组件测试
- **集成测试**: 页面级组件测试
- **交互测试**: 使用 user-event 模拟用户操作
- **可访问性测试**: 使用 Testing Library 查询验证
- **模拟数据**: 在 `src/test/` 目录中统一管理

### 开发工具

#### ESLint 9
- **用途**: 代码检查和格式化
- **配置**: TypeScript 和 React 专用规则
- **插件**:
  - `@eslint/js` - JavaScript 基础规则
  - `eslint-plugin-react-hooks` - React Hooks 规则
  - `eslint-plugin-react-refresh` - Fast Refresh 支持
  - `typescript-eslint` - TypeScript 专用规则

#### @vitejs/plugin-react
- **用途**: Vite 的 React 插件
- **特性**: 
  - 使用 Babel 实现 Fast Refresh
  - JSX 转换支持

### 样式技术

#### CSS Modules
- **用途**: 组件作用域样式
- **文件命名**: `.module.css`
- **特性**:
  - 避免样式冲突
  - 组件级样式隔离
  - 类名自动哈希

#### 设计系统
- **一致的色彩方案**
- **统一的排版规范**
- **标准的间距系统**
- **响应式设计**

#### 设计标记（Design Tokens）

```css
/* 颜色 */
--color-primary: #B88E2F;
--color-light-bg: #F9F1E7;
--color-feature-bg: #FAF3EA;
--color-gray-1: #3A3A3A;
--color-gray-3: #898989;

/* 排版 */
--font-family: 'Poppins', sans-serif;
--font-size-48: 48px;
--font-size-25: 25px;
--font-size-20: 20px;

/* 断点 */
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
```

## 功能特性

### 已实现功能

#### 1. 首页（Landing Page）

**完整实现的功能模块**：

- **Header** - 导航栏
  - Logo 和品牌名称
  - 菜单链接（Home、Shop、About、Contact）
  - 操作图标（搜索、收藏、购物车、用户）
  
- **Hero** - 主横幅区域
  - 促销内容展示
  - 行动号召按钮
  
- **Browse Range** - 分类浏览
  - 家具分类展示
  - 分类卡片设计
  
- **Products** - 产品列表
  - 8 个精选产品展示
  - 产品卡片包含：
    - 产品图片
    - 名称和描述
    - 价格显示
    - 折扣标签
    - "New" 标记
    - 悬停交互效果
    
- **Inspiration** - 灵感展示
  - 房间场景轮播
  - 装修灵感展示
  
- **Share Setup** - 分享区域
  - 家具布置图库
  - 用户案例展示
  
- **Footer** - 页脚
  - 站点链接
  - 联系信息
  - 新闻订阅

#### 2. 商店页面（Shop Page）

**完整实现的功能模块**：

- **PageBanner** - 页面横幅
  - 页面标题
  - 面包屑导航
  - 背景图片
  
- **FilterBar** - 控制栏
  - 筛选开关按钮
  - 视图模式切换（网格/列表）
  - 结果计数显示
  - 每页显示数量选择器（16/24/32）
  - 排序下拉菜单（默认/价格/名称）
  
- **ProductGrid** - 产品网格
  - 4 列布局（桌面端）
  - 响应式断点（3/2/1 列）
  - 网格和列表视图模式
  - 复用 ProductCard 组件
  
- **Pagination** - 分页导航
  - 数字页码按钮
  - 下一页按钮
  - 当前页高亮
  - 最后页禁用状态
  
- **FeatureSection** - 特色服务
  - 4 个服务亮点：
    - 高品质保证
    - 质保服务
    - 免费配送
    - 24/7 客服支持
    
- **FilterPanel** - 筛选面板
  - 侧滑面板
  - 分类筛选
  - 价格范围筛选
  - 应用/清除功能

#### 3. 联系页面（Contact Page）

**完整实现的功能模块**：

- **PageBanner** - 页面横幅
  - 背景图片（带模糊效果）
  - Logo 图标
  - "Contact" 标题
  - 面包屑导航（Home > Contact）
  
- **Title Section** - 标题区域
  - "Get In Touch With Us" 主标题
  - 描述性副标题
  
- **ContactInfo** - 联系信息面板
  - 地址信息（带位置图标）
  - 电话号码（带电话图标）
  - 工作时间（带时钟图标）
  
- **ContactForm** - 联系表单
  - 姓名字段（必填，最少 2 字符）
  - 邮箱字段（必填，邮箱格式验证）
  - 主题字段（可选）
  - 消息字段（必填，最少 10 字符，文本域）
  - 提交按钮（金色 #B88E2F）
  - 客户端验证和错误消息
  - 成功消息显示（5 秒后自动消失）
  - 提交成功后表单重置
  
- **ContactContent** - 内容容器
  - 桌面端两列布局
  - 平板端堆叠布局
  - 移动端单列布局
  
- **可访问性特性**:
  - ARIA 标签和属性
  - aria-live 区域
  - 表单标签关联
  - 键盘导航支持
  - WCAG AA 色彩对比度

### 路由系统

应用使用基于 Hash 的路由系统：

- `#home` 或 `/` - 首页
- `#shop` - 商店页面
- `#contact` - 联系页面
- Header 和 Footer 中的导航链接支持所有路由

### 产品数据

应用显示的产品包含：

- 产品图片（来自 Figma 设计）
- 名称和描述
- 价格（包括折扣商品的原价）
- 标签（折扣百分比或 "New" 标记）
- 当前显示 32 个产品（用于分页演示）

### 联系数据

联系信息存储在 `src/constants/contact.ts`：

- 公司地址
- 电话号码（手机和热线）
- 工作时间（工作日和周末）
- 图标 URL（来自 Figma 资源）

## 构建系统

项目使用 Vite 作为构建系统，采用 ES 模块标准。

### 常用命令

```bash
# 启动开发服务器（带 HMR）
npm run dev

# 构建生产版本（TypeScript 编译 + Vite 构建）
npm run build

# 运行 ESLint 检查代码质量
npm run lint

# 本地预览生产构建
npm run preview

# 以 watch 模式运行测试
npm test

# 使用 UI 界面运行测试
npm run test:ui

# 运行一次测试（CI 模式）
npm run test:run
```

## 配置文件

- `vite.config.ts` - Vite 配置
- `vitest.config.ts` - Vitest 测试配置（jsdom 环境）
- `eslint.config.js` - ESLint 扁平配置（TypeScript 和 React 规则）
- `tsconfig.json` - TypeScript 项目引用
- `tsconfig.app.json` - 应用专用 TypeScript 配置
- `tsconfig.node.json` - Node/构建专用 TypeScript 配置

## 资源管理

资源通过 Figma 集成管理，使用下载脚本从设计文件获取图片和图标。资源存储在 `public/assets/` 目录。

### 资源下载脚本

```bash
node scripts/download-figma-assets.js
```

该脚本会：
- 从 Figma API 获取设计文件
- 下载所有图片和图标
- 保存到 `public/assets/` 目录
- 按类型组织文件（icons/、images/）

## 项目状态

### 当前版本

- **版本号**: 0.0.0
- **状态**: 开发中
- **更新日期**: 2025-12-17

### 完成度

- ✅ 首页 - 100%
- ✅ 商店页面 - 100%
- ✅ 联系页面 - 100%
- ✅ 路由系统 - 100%
- ✅ 测试覆盖 - 100%
- ⏳ 购物车功能 - 待开发
- ⏳ 用户认证 - 待开发
- ⏳ 支付集成 - 待开发

## 下一步计划

1. **购物车功能**
   - 添加到购物车
   - 购物车页面
   - 数量管理
   
2. **用户系统**
   - 用户注册
   - 用户登录
   - 个人资料管理
   
3. **支付集成**
   - 结账流程
   - 支付网关集成
   - 订单管理
   
4. **产品详情**
   - 产品详情页
   - 图片放大查看
   - 产品评论
   
5. **搜索功能**
   - 产品搜索
   - 搜索建议
   - 搜索结果页

6. **后端集成**
   - API 集成
   - 数据持久化
   - 用户认证后端

---

**下一篇**: [架构设计](./02-architecture.md)
