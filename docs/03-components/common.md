# 通用组件文档

通用组件是可在多处复用的基础组件，如分页、特色卡片、面包屑导航等。这些组件具有高度的可复用性和独立性。

## Pagination - 分页导航

### 组件说明

Pagination 提供页面导航功能，支持页码按钮和下一页按钮，自动处理禁用状态。

### 功能特性

- 数字页码按钮
- 下一页按钮
- 当前页高亮
- 最后页禁用状态
- 点击切换页面

### Props API

```typescript
interface PaginationProps {
  currentPage: number;                    // 当前页码（从 1 开始）
  totalPages: number;                     // 总页数
  onPageChange: (page: number) => void;   // 页码变化回调
}
```

### 组件实现

```typescript
/**
 * Pagination 组件
 * 
 * 提供分页导航功能
 */
export function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: PaginationProps) {
  // 生成页码数组
  const pages = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }, [totalPages]);

  // 判断是否为最后一页
  const isLastPage = currentPage === totalPages;

  return (
    <nav className={styles.pagination} aria-label="分页导航">
      <ul className={styles.list}>
        {/* 页码按钮 */}
        {pages.map(page => (
          <li key={page}>
            <button
              onClick={() => onPageChange(page)}
              className={`${styles.pageButton} ${
                page === currentPage ? styles.active : ''
              }`}
              aria-label={`第 ${page} 页`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          </li>
        ))}

        {/* 下一页按钮 */}
        <li>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            className={styles.nextButton}
            disabled={isLastPage}
            aria-label="下一页"
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
```

### 样式设计

```css
/* Pagination.module.css */
.pagination {
  display: flex;
  justify-content: center;
  padding: 3rem 0;
}

.list {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.pageButton,
.nextButton {
  min-width: 60px;
  height: 60px;
  border-radius: 10px;
  border: none;
  background-color: #F9F1E7;
  color: #000000;
  font-size: 20px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.2s;
}

.pageButton:hover,
.nextButton:hover:not(:disabled) {
  background-color: #B88E2F;
  color: #FFFFFF;
}

.pageButton.active {
  background-color: #B88E2F;
  color: #FFFFFF;
}

.nextButton:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .pageButton,
  .nextButton {
    min-width: 48px;
    height: 48px;
    font-size: 16px;
  }
  
  .list {
    gap: 0.75rem;
  }
}
```

### 使用示例

```typescript
import { Pagination } from '@/components/Pagination';

function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <ProductGrid products={currentProducts} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
}
```

### 可访问性

- 使用 `<nav>` 标签包裹
- 提供 `aria-label="分页导航"`
- 页码按钮提供 `aria-label`
- 当前页使用 `aria-current="page"`
- 禁用按钮使用 `disabled` 属性

### 测试示例

```typescript
describe('Pagination', () => {
  const mockOnPageChange = vi.fn();

  it('应该渲染所有页码按钮', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
      />
    );

    expect(screen.getByLabelText('第 1 页')).toBeInTheDocument();
    expect(screen.getByLabelText('第 2 页')).toBeInTheDocument();
    expect(screen.getByLabelText('第 3 页')).toBeInTheDocument();
  });

  it('应该高亮当前页', () => {
    render(
      <Pagination
        currentPage={2}
        totalPages={3}
        onPageChange={mockOnPageChange}
      />
    );

    const currentPageButton = screen.getByLabelText('第 2 页');
    expect(currentPageButton).toHaveAttribute('aria-current', 'page');
  });

  it('应该在最后一页禁用下一页按钮', () => {
    render(
      <Pagination
        currentPage={3}
        totalPages={3}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = screen.getByLabelText('下一页');
    expect(nextButton).toBeDisabled();
  });

  it('应该在点击页码时调用回调', () => {
    render(
      <Pagination
        currentPage={1}
        totalPages={3}
        onPageChange={mockOnPageChange}
      />
    );

    const page2Button = screen.getByLabelText('第 2 页');
    fireEvent.click(page2Button);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });
});
```

---

## FeatureCard - 特色卡片

### 组件说明

FeatureCard 展示单个服务特色，包括图标、标题和描述。

### 功能特性

- 图标展示
- 标题和描述
- 一致的样式
- 响应式布局

### Props API

```typescript
interface FeatureCardProps {
  icon: string;         // 图标 URL
  title: string;        // 特色标题
  description: string;  // 特色描述
}
```

### 组件实现

```typescript
/**
 * FeatureCard 组件
 * 
 * 展示单个服务特色
 */
export function FeatureCard({ 
  icon, 
  title, 
  description 
}: FeatureCardProps) {
  return (
    <article className={styles.card}>
      <img 
        src={icon} 
        alt="" 
        className={styles.icon}
      />
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  );
}
```

### 样式设计

```css
/* FeatureCard.module.css */
.card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
}

.icon {
  width: 60px;
  height: 60px;
  object-fit: contain;
  flex-shrink: 0;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.title {
  font-size: 25px;
  font-weight: 600;
  color: #242424;
  margin: 0;
}

.description {
  font-size: 20px;
  font-weight: 500;
  color: #898989;
  margin: 0;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .card {
    flex-direction: column;
    text-align: center;
    padding: 1rem;
  }
  
  .title {
    font-size: 20px;
  }
  
  .description {
    font-size: 16px;
  }
}
```

### 使用示例

```typescript
import { FeatureCard } from '@/components/FeatureCard';

function FeatureSection() {
  return (
    <section className="features">
      <FeatureCard
        icon="/assets/icons/quality-icon.svg"
        title="High Quality"
        description="crafted from top materials"
      />
      <FeatureCard
        icon="/assets/icons/warranty-icon.svg"
        title="Warranty Protection"
        description="Over 2 years"
      />
      <FeatureCard
        icon="/assets/icons/shipping-icon.svg"
        title="Free Shipping"
        description="Order over 150 $"
      />
      <FeatureCard
        icon="/assets/icons/support-icon.svg"
        title="24 / 7 Support"
        description="Dedicated support"
      />
    </section>
  );
}
```

### 测试示例

```typescript
describe('FeatureCard', () => {
  const props = {
    icon: '/test-icon.svg',
    title: 'High Quality',
    description: 'crafted from top materials'
  };

  it('应该渲染图标', () => {
    render(<FeatureCard {...props} />);
    
    const icon = screen.getByRole('img');
    expect(icon).toHaveAttribute('src', '/test-icon.svg');
  });

  it('应该渲染标题和描述', () => {
    render(<FeatureCard {...props} />);
    
    expect(screen.getByText('High Quality')).toBeInTheDocument();
    expect(screen.getByText('crafted from top materials')).toBeInTheDocument();
  });
});
```

---

## FeatureSection - 特色服务区

### 组件说明

FeatureSection 展示所有服务特色的容器组件，包含 4 个特色卡片。

### 功能特性

- 展示 4 个服务特色
- 响应式网格布局
- 统一的背景样式

### Props API

```typescript
interface FeatureSectionProps {
  className?: string;  // 可选的自定义类名
}
```

### 组件实现

```typescript
/**
 * FeatureSection 组件
 * 
 * 展示所有服务特色
 */
export function FeatureSection({ className }: FeatureSectionProps) {
  return (
    <section className={`${styles.section} ${className || ''}`}>
      <div className={styles.container}>
        {FEATURES.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
```

### 特色数据

```typescript
// src/constants/features.ts
export const FEATURES = [
  {
    icon: '/assets/icons/quality-icon.svg',
    title: 'High Quality',
    description: 'crafted from top materials'
  },
  {
    icon: '/assets/icons/warranty-icon.svg',
    title: 'Warranty Protection',
    description: 'Over 2 years'
  },
  {
    icon: '/assets/icons/shipping-icon.svg',
    title: 'Free Shipping',
    description: 'Order over 150 $'
  },
  {
    icon: '/assets/icons/support-icon.svg',
    title: '24 / 7 Support',
    description: 'Dedicated support'
  }
];
```

### 样式设计

```css
/* FeatureSection.module.css */
.section {
  background-color: #FAF3EA;
  padding: 6rem 0;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .section {
    padding: 3rem 0;
  }
  
  .container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}
```

---

## Hero - 英雄横幅

### 组件说明

Hero 是首页的主视觉横幅区域，展示品牌形象和主要行动号召。

### 功能特性

- 全屏背景图片
- 内容卡片叠加
- 行动号召按钮
- 响应式布局

### Props API

```typescript
interface HeroProps {
  className?: string;  // 可选的自定义类名
}
```

### 组件实现

```typescript
/**
 * Hero 组件
 * 
 * 显示首页主横幅区域
 */
export function Hero({ className }: HeroProps) {
  return (
    <section 
      className={`${styles.hero} ${className || ''}`}
      style={{
        backgroundImage: 'url(/assets/images/hero-bg.jpg)'
      }}
    >
      <div className={styles.container}>
        <div className={styles.card}>
          <span className={styles.label}>New Arrival</span>
          <h1 className={styles.title}>
            Discover Our<br />
            New Collection
          </h1>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Ut elit tellus, luctus nec ullamcorper mattis.
          </p>
          <a href="#shop" className={styles.button}>
            BUY NOW
          </a>
        </div>
      </div>
    </section>
  );
}
```

### 样式设计

```css
/* Hero.module.css */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  display: flex;
  justify-content: flex-end;
}

.card {
  background-color: #FFF3E3;
  padding: 3.875rem 2.5rem;
  max-width: 643px;
  border-radius: 10px;
}

.label {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.title {
  font-size: 52px;
  font-weight: 700;
  color: #B88E2F;
  margin: 0.5rem 0 1rem;
  line-height: 1.2;
}

.description {
  font-size: 18px;
  color: #333333;
  line-height: 1.5;
  margin-bottom: 2.875rem;
}

.button {
  display: inline-block;
  padding: 1.563rem 4.5rem;
  background-color: #B88E2F;
  color: #FFFFFF;
  text-decoration: none;
  font-size: 16px;
  font-weight: 700;
  text-transform: uppercase;
  transition: background-color 0.2s;
}

.button:hover {
  background-color: #967024;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .container {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero {
    min-height: 80vh;
  }
  
  .card {
    padding: 2rem 1.5rem;
  }
  
  .title {
    font-size: 36px;
  }
  
  .description {
    font-size: 16px;
  }
}
```

---

## BrowseRange - 分类浏览

### 组件说明

BrowseRange 展示产品分类，允许用户按类别浏览产品。

### 功能特性

- 分类卡片展示
- 响应式网格布局
- 分类标题和图片

### 组件实现

```typescript
/**
 * BrowseRange 组件
 * 
 * 展示产品分类浏览区
 */
export function BrowseRange({ className }: BrowseRangeProps) {
  const categories = [
    {
      id: '1',
      name: 'Dining',
      image: '/assets/images/dining.jpg'
    },
    {
      id: '2',
      name: 'Living',
      image: '/assets/images/living.jpg'
    },
    {
      id: '3',
      name: 'Bedroom',
      image: '/assets/images/bedroom.jpg'
    }
  ];

  return (
    <section className={`${styles.section} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Browse The Range</h2>
        <p className={styles.subtitle}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <div className={styles.grid}>
          {categories.map(category => (
            <CategoryCard
              key={category.id}
              image={category.image}
              title={category.name}
              alt={`${category.name} furniture`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
```

### CategoryCard 子组件

```typescript
/**
 * CategoryCard 组件
 * 
 * 展示单个分类卡片
 */
export function CategoryCard({ 
  image, 
  title, 
  alt 
}: CategoryCardProps) {
  return (
    <article className={styles.categoryCard}>
      <img 
        src={image} 
        alt={alt} 
        className={styles.categoryImage}
      />
      <h3 className={styles.categoryTitle}>{title}</h3>
    </article>
  );
}
```

---

## 通用组件最佳实践

### 1. 组件独立性

- 组件应该是独立的、可复用的
- 避免依赖外部状态
- 通过 props 接收所有必要数据
- 通过回调函数与父组件通信

### 2. Props 设计

- 保持 props API 简单明确
- 使用 TypeScript 接口定义 props
- 为可选 props 提供默认值
- 使用描述性的 prop 名称

### 3. 样式隔离

- 使用 CSS Modules 避免样式冲突
- 支持自定义 className prop
- 遵循 BEM 命名约定
- 提供主题变量支持

### 4. 可访问性

- 使用语义化 HTML 标签
- 提供适当的 ARIA 属性
- 支持键盘导航
- 确保图片有合适的 alt 文本

### 5. 性能优化

- 使用 useMemo 缓存计算结果
- 使用 useCallback 缓存回调函数
- 避免在渲染中创建新对象
- 适当使用 React.memo

### 6. 测试覆盖

- 测试所有 props 组合
- 测试用户交互
- 测试边界情况
- 测试可访问性特性

---

**上一篇**: [业务组件](./business.md)  
**下一篇**: [设计系统](../04-design-system.md)
