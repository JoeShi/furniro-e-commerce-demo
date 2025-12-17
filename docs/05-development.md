# 开发指南

本文档提供 Furniro 项目的完整开发指南，包括环境配置、编码规范、开发流程和最佳实践。

## 环境配置

### 系统要求

- **Node.js**: 18.0 或更高版本
- **npm**: 9.0 或更高版本
- **操作系统**: Windows 10+、macOS 10.15+、Linux（任何现代发行版）
- **浏览器**:现代浏览器（Chrome、Firefox、Safari、Edge 最新版本）

### 检查环境

```bash
# 检查 Node.js 版本
node --version
# 输出: v18.0.0 或更高

# 检查 npm 版本
npm --version
# 输出: 9.0.0 或更高
```

### 克隆项目

```bash
# 克隆仓库
git clone https://github.com/JoeShi/furniro-e-commerce-demo.git

# 进入项目目录
cd furniro-e-commerce-demo
```

### 安装依赖

```bash
# 安装所有依赖包
npm install

# 或使用 npm ci 进行干净安装（推荐用于 CI/CD）
npm ci
```

### 启动开发服务器

```bash
# 启动开发服务器（带 HMR）
npm run dev

# 服务器将在 http://localhost:5173 运行
```

## 项目脚本

### 开发脚本

```bash
# 启动开发服务器
npm run dev
# - 启动 Vite 开发服务器
# - 启用热模块替换（HMR）
# - 默认端口：5173
```

### 构建脚本

```bash
# 构建生产版本
npm run build
# 步骤：
# 1. TypeScript 编译检查（tsc -b）
# 2. Vite 构建优化
# 3. 输出到 dist/ 目录
```

### 代码检查

```bash
# 运行 ESLint 检查
npm run lint
# - 检查所有 .ts 和 .tsx 文件
# - 报告代码质量问题
# - 自动修复：添加 --fix 参数
```

### 预览构建

```bash
# 预览生产构建
npm run preview
# - 本地预览构建后的应用
# - 默认端口：4173
```

### 测试脚本

```bash
# 监听模式运行测试
npm test
# 或
npm run test
# - 文件变化时自动重新运行
# - 适合开发时使用

# 运行一次测试（CI 模式）
npm run test:run
# - 运行所有测试一次
# - 生成覆盖率报告
# - 适合 CI/CD 环境

# 使用 UI 界面运行测试
npm run test:ui
# - 打开 Vitest UI 界面
# - 可视化测试结果
# - 方便调试
```

## 编码规范

### TypeScript 规范

#### 1. 类型定义

```typescript
// ✅ 好的做法：明确定义类型
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
}

// ❌ 避免：使用 any 类型
const data: any = fetchData();

// ✅ 正确：定义具体类型
interface ApiResponse {
  data: Product[];
  status: number;
}
```

#### 2. 接口命名

```typescript
// Props 接口以 Props 结尾
interface HeaderProps {
  className?: string;
}

// 数据模型使用名词
interface Product {
  id: string;
  name: string;
}

// 类型别名使用描述性名称
type ViewMode = 'grid' | 'list';
type SortOption = 'default' | 'price-asc' | 'price-desc';
```

#### 3. 可选属性

```typescript
// ✅ 使用 ? 标记可选属性
interface ComponentProps {
  title: string;        // 必需
  subtitle?: string;    // 可选
  className?: string;   // 可选
}

// ✅ 为可选 props 提供默认值
function Component({ title, subtitle = '', className = '' }: ComponentProps) {
  // ...
}
```

### React 组件规范

#### 1. 组件定义

```typescript
// ✅ 推荐：使用函数组件和箭头函数
export const ComponentName = ({ prop1, prop2 }: ComponentProps) => {
  return <div>{/* JSX */}</div>;
};

// ✅ 或使用函数声明
export function ComponentName({ prop1, prop2 }: ComponentProps) {
  return <div>{/* JSX */}</div>;
}

// ❌ 避免：类组件（除非有特殊需求）
class ComponentName extends React.Component {
  // ...
}
```

#### 2. Hooks 使用顺序

```typescript
export function Component({ data }: Props) {
  // 1. useState - 状态定义
  const [count, setCount] = useState(0);
  const [items, setItems] = useState<Item[]>([]);
  
  // 2. useRef - 引用
  const inputRef = useRef<HTMLInputElement>(null);
  
  // 3. useMemo - 计算值
  const filteredItems = useMemo(() => {
    return items.filter(item => item.active);
  }, [items]);
  
  // 4. useCallback - 回调函数
  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);
  
  // 5. useEffect - 副作用
  useEffect(() => {
    // 副作用逻辑
    return () => {
      // 清理
    };
  }, [dependencies]);
  
  // 6. 渲染
  return <div>{/* JSX */}</div>;
}
```

#### 3. Props 解构

```typescript
// ✅ 推荐：在参数中解构 props
export function Component({ title, subtitle, onClick }: Props) {
  return <div>{title}</div>;
}

// ❌ 避免：在函数体中解构
export function Component(props: Props) {
  const { title, subtitle, onClick } = props;
  return <div>{title}</div>;
}
```

### CSS Modules 规范

#### 1. 类名命名

```css
/* ✅ 使用驼峰命名法 */
.productCard { }
.cardTitle { }
.imageContainer { }

/* ❌ 避免：使用短横线（虽然也支持） */
.product-card { }
.card-title { }
```

#### 2. 样式组织

```css
/* ComponentName.module.css */

/* 1. 容器样式 */
.container {
  display: flex;
  flex-direction: column;
}

/* 2. 子元素样式 */
.header { }
.content { }
.footer { }

/* 3. 状态样式 */
.active { }
.disabled { }
.error { }

/* 4. 响应式样式 */
@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
}
```

#### 3. 样式导入和使用

```typescript
import styles from './Component.module.css';

// ✅ 使用对象属性访问
<div className={styles.container}>
  <h1 className={styles.title}>Title</h1>
</div>

// ✅ 条件类名
<div className={`${styles.button} ${isActive ? styles.active : ''}`}>

// ✅ 支持外部类名
<div className={`${styles.component} ${className || ''}`}>
```

### 文件命名规范

```
组件文件:
  - ComponentName.tsx       // 组件实现
  - ComponentName.module.css // 样式文件
  - ComponentName.test.tsx   // 测试文件
  - index.ts                // 导出文件

常量文件:
  - products.ts             // 小写，描述性名称
  - features.ts
  - contact.ts

类型文件:
  - index.ts                // 类型定义集中管理

工具文件:
  - formatters.ts           // 小写，复数形式
  - validators.ts
  - helpers.ts
```

## 组件开发模式

### 创建新组件

#### 1. 创建组件目录

```bash
mkdir src/components/NewComponent
cd src/components/NewComponent
```

#### 2. 创建组件文件

```typescript
// NewComponent.tsx
import styles from './NewComponent.module.css';

interface NewComponentProps {
  // 定义 props
  title: string;
  className?: string;
}

/**
 * NewComponent 组件说明
 * 
 * 详细描述组件的功能和用途
 * 
 * @param props - 组件属性
 * @returns JSX 元素
 */
export function NewComponent({ title, className }: NewComponentProps) {
  return (
    <div className={`${styles.container} ${className || ''}`}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}
```

#### 3. 创建样式文件

```css
/* NewComponent.module.css */
.container {
  padding: 1rem;
}

.title {
  font-size: 1.5rem;
  font-weight: 600;
}
```

#### 4. 创建测试文件

```typescript
// NewComponent.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NewComponent } from './NewComponent';

describe('NewComponent', () => {
  it('应该渲染标题', () => {
    render(<NewComponent title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });
});
```

#### 5. 创建导出文件

```typescript
// index.ts
export { NewComponent } from './NewComponent';
export type { NewComponentProps } from './NewComponent';
```

### 组件测试模式

#### 基础渲染测试

```typescript
import { render, screen } from '@testing-library/react';

it('应该正确渲染', () => {
  render(<Component prop="value" />);
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});
```

#### 用户交互测试

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

it('应该处理点击事件', async () => {
  const user = userEvent.setup();
  const handleClick = vi.fn();
  
  render(<Button onClick={handleClick}>Click me</Button>);
  
  await user.click(screen.getByRole('button'));
  
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

#### Props 测试

```typescript
it('应该接受自定义 className', () => {
  const { container } = render(<Component className="custom-class" />);
  expect(container.firstChild).toHaveClass('custom-class');
});
```

## 状态管理模式

### 本地状态

```typescript
// 简单状态
const [isOpen, setIsOpen] = useState(false);

// 对象状态
const [formData, setFormData] = useState({
  name: '',
  email: ''
});

// 更新对象状态
setFormData(prev => ({
  ...prev,
  name: 'New Name'
}));
```

### 派生状态

```typescript
// ✅ 使用 useMemo 缓存计算结果
const filteredProducts = useMemo(() => {
  return products.filter(p => p.category === selectedCategory);
}, [products, selectedCategory]);

// ❌ 避免：创建不必要的状态
const [filteredProducts, setFilteredProducts] = useState([]);
useEffect(() => {
  setFilteredProducts(products.filter(...));
}, [products, selectedCategory]);
```

### 事件处理

```typescript
// ✅ 使用 useCallback 缓存处理函数
const handleSubmit = useCallback((e: React.FormEvent) => {
  e.preventDefault();
  // 处理逻辑
}, [dependencies]);

// ✅ 内联箭头函数（简单情况）
<button onClick={() => setCount(c => c + 1)}>

// ❌ 避免：在渲染中创建新函数（会导致子组件重渲染）
<ExpensiveChild onUpdate={() => handleUpdate(id)} />
```

## Git 工作流

### 分支命名

```bash
# 功能分支
feature/add-product-filter
feature/implement-cart

# 修复分支
fix/header-navigation
fix/price-calculation

# 热修复分支
hotfix/critical-bug

# 文档分支
docs/update-readme
docs/api-documentation
```

### 提交消息规范

```bash
# 格式：类型: 简短描述

# 功能
feat: 添加产品筛选功能
feat: 实现购物车页面

# 修复
fix: 修复头部导航链接问题
fix: 修正价格计算错误

# 文档
docs: 更新 README 文档
docs: 添加 API 使用说明

# 样式
style: 调整按钮样式
style: 修复响应式布局问题

# 重构
refactor: 重构产品卡片组件
refactor: 优化筛选逻辑

# 测试
test: 添加产品组件测试
test: 完善表单验证测试

# 构建
build: 更新依赖版本
build: 优化构建配置
```

### 提交流程

```bash
# 1. 查看文件状态
git status

# 2. 添加变更文件
git add src/components/NewComponent/

# 3. 提交变更（使用规范的提交消息）
git commit -m "feat: 添加新组件 NewComponent"

# 4. 推送到远程
git push origin feature/new-component
```

## 代码审查清单

### 功能检查

- [ ] 功能按预期工作
- [ ] 处理了所有边界情况
- [ ] 错误处理完善
- [ ] 输入验证正确

### 代码质量

- [ ] 代码清晰易读
- [ ] 遵循项目编码规范
- [ ] 没有重复代码
- [ ] 适当的注释

### 性能

- [ ] 没有不必要的重渲染
- [ ] 使用了 useMemo/useCallback
- [ ] 图片和资源优化

### 测试

- [ ] 有单元测试覆盖
- [ ] 测试用例全面
- [ ] 所有测试通过

### 可访问性

- [ ] 语义化 HTML
- [ ] 适当的 ARIA 属性
- [ ] 键盘可访问
- [ ] 色彩对比度符合标准

### 响应式

- [ ] 移动端显示正常
- [ ] 平板端显示正常
- [ ] 桌面端显示正常

## 调试技巧

### React DevTools

```bash
# 安装 React DevTools 浏览器扩展
# Chrome: https://chrome.google.com/webstore
# Firefox: https://addons.mozilla.org/firefox
```

使用技巧：
- 检查组件层级
- 查看 props 和 state
- 分析组件渲染性能
- 查找渲染问题

### Vite 开发工具

```typescript
// vite.config.ts
export default defineConfig({
  server: {
    // 自动打开浏览器
    open: true,
    // 自定义端口
    port: 3000
  }
});
```

### 浏览器控制台

```typescript
// 开发环境调试
console.log('数据:', data);
console.table(products);
console.error('错误:', error);

// 生产环境移除（Vite 自动处理）
```

## 性能优化

### 组件优化

```typescript
// 使用 React.memo 避免不必要的重渲染
export const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* 昂贵的渲染 */}</div>;
});

// 使用 useMemo 缓存计算结果
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// 使用 useCallback 缓存回调
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

### 代码分割

```typescript
// 懒加载路由组件
const ShopPage = lazy(() => import('./pages/ShopPage'));

// 在路由中使用
<Suspense fallback={<Loading />}>
  <ShopPage />
</Suspense>
```

### 图片优化

```typescript
// 使用适当的图片格式
// - JPEG: 照片
// - PNG: 透明图片
// - SVG: 图标和矢量图

// 提供多种尺寸
<img
  src="/images/product.jpg"
  srcSet="
    /images/product-small.jpg 400w,
    /images/product-medium.jpg 800w,
    /images/product-large.jpg 1200w
  "
  sizes="(max-width: 600px) 400px, (max-width: 1200px) 800px, 1200px"
  alt="产品图片"
/>
```

## 常见问题

### 问题 1: 端口被占用

```bash
# 错误信息: Port 5173 is already in use

# 解决方案 1: 杀死占用端口的进程
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9

# 解决方案 2: 使用其他端口
npm run dev -- --port 3000
```

### 问题 2: 模块找不到

```bash
# 错误信息: Cannot find module

# 解决方案: 重新安装依赖
rm -rf node_modules package-lock.json
npm install
```

### 问题 3: TypeScript 类型错误

```typescript
// 错误: Property 'xxx' does not exist on type 'yyy'

// 解决方案: 确保类型定义正确
interface Props {
  xxx: string;  // 添加缺失的属性
}
```

## 开发工具推荐

### IDE/编辑器

- **VS Code** (推荐)
  - ESLint 扩展
  - Prettier 扩展
  - TypeScript 支持
  - React 代码片段

### 浏览器扩展

- React Developer Tools
- Redux DevTools (如果使用 Redux)
- Lighthouse (性能分析)

### 命令行工具

```bash
# 代码格式化
npm install -g prettier

# 类型检查
tsc --noEmit --watch
```

---

**上一篇**: [设计系统](./04-design-system.md)  
**下一篇**: [部署指南](./06-deployment.md)
