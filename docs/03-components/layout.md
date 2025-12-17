# 布局组件文档

布局组件是构成页面基础结构的组件，包括页头、页脚和页面横幅等。这些组件在多个页面中共享使用。

## Header - 导航头部

### 组件说明

Header 是应用的主导航栏，固定在页面顶部，提供品牌标识、导航链接和用户操作入口。

### 功能特性

- 品牌 Logo 和名称展示
- 主导航菜单
- 用户操作图标（搜索、收藏、购物车、账户）
- 响应式布局

### Props API

```typescript
interface HeaderProps {
  className?: string;  // 可选的自定义类名
}
```

### 组件实现

```typescript
/**
 * Header 组件
 * 
 * 显示导航栏，包含品牌标志、导航链接和用户操作图标
 */
export const Header = ({ className }: HeaderProps) => {
  return (
    <header className={`${styles.header} ${className || ''}`}>
      <div className={styles.container}>
        {/* 品牌标志和名称 */}
        <div className={styles.brand}>
          <img 
            src="/assets/images/meubel-house-logo.png" 
            alt="Furniro Logo" 
            className={styles.logo}
          />
          <span className={styles.brandName}>Furniro</span>
        </div>

        {/* 导航链接 */}
        <nav className={styles.nav}>
          <a href="#home" className={styles.navLink}>Home</a>
          <a href="#shop" className={styles.navLink}>Shop</a>
          <a href="#about" className={styles.navLink}>About</a>
          <a href="#contact" className={styles.navLink}>Contact</a>
        </nav>

        {/* 用户操作图标 */}
        <div className={styles.userActions}>
          <button className={styles.iconButton} aria-label="Account">
            <img src="/assets/icons/account-icon.svg" alt="" />
          </button>
          <button className={styles.iconButton} aria-label="Search">
            <img src="/assets/icons/search-icon.svg" alt="" />
          </button>
          <button className={styles.iconButton} aria-label="Wishlist">
            <img src="/assets/icons/heart-icon.svg" alt="" />
          </button>
          <button className={styles.iconButton} aria-label="Shopping Cart">
            <img src="/assets/icons/cart-icon.svg" alt="" />
          </button>
        </div>
      </div>
    </header>
  );
};
```

### 样式设计

```css
/* Header.module.css */
.header {
  background-color: #FFFFFF;
  padding: 1.5rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
}

.logo {
  width: 50px;
  height: 32px;
}

.brandName {
  font-size: 24px;
  font-weight: 700;
  color: #000000;
}

.nav {
  display: flex;
  gap: 3rem;
  flex: 1;
  justify-content: center;
}

.navLink {
  color: #000000;
  text-decoration: none;
  font-weight: 500;
  font-size: 16px;
  transition: color 0.2s;
}

.navLink:hover {
  color: #B88E2F;
}

.userActions {
  display: flex;
  gap: 2rem;
}

.iconButton {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
}

.iconButton img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav {
    display: none; /* 移动端隐藏导航 */
  }
  
  .userActions {
    gap: 1rem;
  }
}
```

### 使用示例

```typescript
import { Header } from '@/components/Header';

function App() {
  return (
    <>
      <Header />
      {/* 页面内容 */}
    </>
  );
}
```

### 可访问性

- 使用语义化的 `<header>` 标签
- 导航使用 `<nav>` 标签
- 图标按钮提供 `aria-label` 属性
- 装饰性图标使用空 `alt` 属性

### 测试示例

```typescript
describe('Header', () => {
  it('应该渲染品牌 Logo 和名称', () => {
    render(<Header />);
    
    const logo = screen.getByAltText('Furniro Logo');
    const brandName = screen.getByText('Furniro');
    
    expect(logo).toBeInTheDocument();
    expect(brandName).toBeInTheDocument();
  });
  
  it('应该渲染所有导航链接', () => {
    render(<Header />);
    
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Shop')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });
  
  it('应该渲染所有操作按钮', () => {
    render(<Header />);
    
    expect(screen.getByLabelText('Account')).toBeInTheDocument();
    expect(screen.getByLabelText('Search')).toBeInTheDocument();
    expect(screen.getByLabelText('Wishlist')).toBeInTheDocument();
    expect(screen.getByLabelText('Shopping Cart')).toBeInTheDocument();
  });
});
```

---

## Footer - 页脚

### 组件说明

Footer 是页面底部组件，包含公司信息、快速链接、帮助信息和新闻订阅功能。

### 功能特性

- 公司地址信息
- 快速导航链接
- 帮助和支持链接
- 新闻订阅表单
- 版权信息

### Props API

```typescript
interface FooterProps {
  className?: string;  // 可选的自定义类名
}
```

### 组件实现

```typescript
/**
 * Footer 组件
 * 
 * 显示页脚信息，包括公司信息、链接和新闻订阅
 */
export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={`${styles.footer} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* 公司信息 */}
          <div className={styles.column}>
            <h3 className={styles.brandName}>Furniro.</h3>
            <address className={styles.address}>
              400 University Drive Suite 200 Coral Gables,<br />
              FL 33134 USA
            </address>
          </div>

          {/* 快速链接 */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Links</h4>
            <nav className={styles.links}>
              <a href="#home" className={styles.link}>Home</a>
              <a href="#shop" className={styles.link}>Shop</a>
              <a href="#about" className={styles.link}>About</a>
              <a href="#contact" className={styles.link}>Contact</a>
            </nav>
          </div>

          {/* 帮助信息 */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Help</h4>
            <nav className={styles.links}>
              <a href="#payment" className={styles.link}>Payment Options</a>
              <a href="#returns" className={styles.link}>Returns</a>
              <a href="#privacy" className={styles.link}>Privacy Policies</a>
            </nav>
          </div>

          {/* 新闻订阅 */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Newsletter</h4>
            <form className={styles.newsletter}>
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className={styles.emailInput}
                aria-label="Email address"
              />
              <button type="submit" className={styles.subscribeButton}>
                SUBSCRIBE
              </button>
            </form>
          </div>
        </div>

        {/* 版权信息 */}
        <div className={styles.copyright}>
          <p>2023 Furniro. All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};
```

### 样式设计

```css
/* Footer.module.css */
.footer {
  background-color: #FFFFFF;
  border-top: 1px solid #D9D9D9;
  padding: 3rem 0 2rem;
  margin-top: 4rem;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 2rem;
}

.grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 4rem;
  margin-bottom: 3rem;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.brandName {
  font-size: 24px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 1rem;
}

.address {
  font-style: normal;
  color: #9F9F9F;
  line-height: 1.6;
}

.columnTitle {
  font-size: 16px;
  font-weight: 500;
  color: #9F9F9F;
  margin: 0 0 1rem;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.link {
  color: #000000;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.link:hover {
  color: #B88E2F;
}

.newsletter {
  display: flex;
  gap: 0.5rem;
}

.emailInput {
  flex: 1;
  padding: 0.75rem 1rem;
  border: 1px solid #000000;
  border-radius: 4px;
  font-size: 14px;
}

.subscribeButton {
  padding: 0.75rem 1.5rem;
  background-color: #000000;
  color: #FFFFFF;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.subscribeButton:hover {
  background-color: #B88E2F;
}

.copyright {
  padding-top: 2rem;
  border-top: 1px solid #D9D9D9;
  text-align: left;
  color: #000000;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .grid {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
  
  .newsletter {
    flex-direction: column;
  }
}
```

### 使用示例

```typescript
import { Footer } from '@/components/Footer';

function App() {
  return (
    <>
      {/* 页面内容 */}
      <Footer />
    </>
  );
}
```

### 可访问性

- 使用语义化的 `<footer>` 标签
- 地址使用 `<address>` 标签
- 导航使用 `<nav>` 标签
- 表单输入提供 `aria-label` 属性

### 测试示例

```typescript
describe('Footer', () => {
  it('应该渲染品牌名称和地址', () => {
    render(<Footer />);
    
    expect(screen.getByText(/Furniro/i)).toBeInTheDocument();
    expect(screen.getByText(/400 University Drive/i)).toBeInTheDocument();
  });
  
  it('应该渲染所有链接分组', () => {
    render(<Footer />);
    
    expect(screen.getByText('Links')).toBeInTheDocument();
    expect(screen.getByText('Help')).toBeInTheDocument();
    expect(screen.getByText('Newsletter')).toBeInTheDocument();
  });
  
  it('应该有新闻订阅表单', () => {
    render(<Footer />);
    
    const emailInput = screen.getByLabelText(/Email address/i);
    const subscribeButton = screen.getByRole('button', { name: /SUBSCRIBE/i });
    
    expect(emailInput).toBeInTheDocument();
    expect(subscribeButton).toBeInTheDocument();
  });
});
```

---

## PageBanner - 页面横幅

### 组件说明

PageBanner 是页面顶部的横幅组件，显示页面标题、面包屑导航和背景图片。支持可选的 Logo 显示。

### 功能特性

- 页面标题展示
- 面包屑导航
- 背景图片（带模糊效果）
- 可选 Logo 图标
- 响应式布局

### Props API

```typescript
interface Breadcrumb {
  label: string;    // 面包屑文本
  path?: string;    // 可选的链接路径
}

interface PageBannerProps {
  title: string;              // 页面标题
  breadcrumbs: Breadcrumb[];  // 面包屑导航数组
  backgroundImage: string;    // 背景图片 URL
  logo?: string;              // 可选的 Logo URL
}
```

### 组件实现

```typescript
/**
 * PageBanner 组件
 * 
 * 显示页面横幅，包含标题、面包屑导航和背景图片
 */
export const PageBanner = ({ 
  title, 
  breadcrumbs, 
  backgroundImage,
  logo 
}: PageBannerProps) => {
  return (
    <div 
      className={styles.banner}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className={styles.overlay} />
      <div className={styles.content}>
        {logo && (
          <img src={logo} alt="" className={styles.logo} />
        )}
        <h1 className={styles.title}>{title}</h1>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <ol className={styles.breadcrumbList}>
            {breadcrumbs.map((crumb, index) => (
              <li key={index} className={styles.breadcrumbItem}>
                {crumb.path ? (
                  <a href={crumb.path} className={styles.breadcrumbLink}>
                    {crumb.label}
                  </a>
                ) : (
                  <span className={styles.breadcrumbCurrent}>
                    {crumb.label}
                  </span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <span className={styles.breadcrumbSeparator}>›</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
};
```

### 样式设计

```css
/* PageBanner.module.css */
.banner {
  position: relative;
  height: 316px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(2px);
}

.content {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.logo {
  width: 77px;
  height: 77px;
  object-fit: contain;
  margin-bottom: 0.5rem;
}

.title {
  font-size: 48px;
  font-weight: 500;
  color: #000000;
  margin: 0;
}

.breadcrumbs {
  margin-top: 0.5rem;
}

.breadcrumbList {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.breadcrumbItem {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.breadcrumbLink {
  color: #000000;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.breadcrumbLink:hover {
  color: #B88E2F;
}

.breadcrumbCurrent {
  color: #000000;
  font-weight: 300;
}

.breadcrumbSeparator {
  color: #000000;
  font-size: 18px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .banner {
    height: 200px;
  }
  
  .title {
    font-size: 32px;
  }
  
  .logo {
    width: 50px;
    height: 50px;
  }
}
```

### 使用示例

```typescript
import { PageBanner } from '@/components/PageBanner';

// 不带 Logo
<PageBanner 
  title="Shop"
  breadcrumbs={[
    { label: 'Home', path: '#home' },
    { label: 'Shop' }
  ]}
  backgroundImage="/assets/images/shop-banner.jpg"
/>

// 带 Logo
<PageBanner 
  title="Contact"
  breadcrumbs={[
    { label: 'Home', path: '#home' },
    { label: 'Contact' }
  ]}
  backgroundImage="/assets/images/shop-banner.jpg"
  logo="/assets/images/meubel-house-logo.png"
/>
```

### 可访问性

- 使用语义化的 `<nav>` 标签
- 提供 `aria-label="Breadcrumb"` 标识
- 使用 `<ol>` 有序列表表示面包屑层级
- Logo 图片使用空 `alt`（装饰性）

### 测试示例

```typescript
describe('PageBanner', () => {
  const props = {
    title: 'Shop',
    breadcrumbs: [
      { label: 'Home', path: '#home' },
      { label: 'Shop' }
    ],
    backgroundImage: '/test-bg.jpg'
  };
  
  it('应该渲染标题', () => {
    render(<PageBanner {...props} />);
    expect(screen.getByText('Shop')).toBeInTheDocument();
  });
  
  it('应该渲染面包屑导航', () => {
    render(<PageBanner {...props} />);
    
    const homeLink = screen.getByRole('link', { name: 'Home' });
    const currentPage = screen.getByText('Shop');
    
    expect(homeLink).toHaveAttribute('href', '#home');
    expect(currentPage).toBeInTheDocument();
  });
  
  it('应该在提供 logo 时显示 logo', () => {
    render(<PageBanner {...props} logo="/logo.png" />);
    
    const logo = screen.getByRole('img');
    expect(logo).toHaveAttribute('src', '/logo.png');
  });
  
  it('应该设置背景图片', () => {
    const { container } = render(<PageBanner {...props} />);
    const banner = container.firstChild;
    
    expect(banner).toHaveStyle({
      backgroundImage: 'url(/test-bg.jpg)'
    });
  });
});
```

---

## 布局组件最佳实践

### 1. 响应式设计

所有布局组件都应支持响应式布局：

```css
/* 移动优先 */
.component {
  /* 移动端样式 */
}

@media (min-width: 768px) {
  .component {
    /* 平板端样式 */
  }
}

@media (min-width: 1024px) {
  .component {
    /* 桌面端样式 */
  }
}
```

### 2. 语义化 HTML

使用正确的语义化标签：

```typescript
<header>    // 页头
<nav>       // 导航
<main>      // 主内容
<footer>    // 页脚
<section>   // 独立区块
<article>   // 文章内容
```

### 3. 可访问性

确保组件符合可访问性标准：

- 提供适当的 ARIA 属性
- 确保键盘可访问
- 提供清晰的标签
- 保持良好的色彩对比度

### 4. 性能优化

- 使用 CSS Modules 避免样式冲突
- 优化图片加载
- 避免不必要的重渲染
- 使用适当的 z-index 层级

### 5. 一致性

保持布局组件的一致性：

- 统一的间距系统
- 一致的色彩使用
- 标准的断点定义
- 统一的字体大小

---

**上一篇**: [页面组件](./pages.md)  
**下一篇**: [业务组件](./business.md)
