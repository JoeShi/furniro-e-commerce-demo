# 页面组件文档

页面组件是应用的顶层组件，对应路由中的不同页面。每个页面组件负责组合多个业务组件，处理页面级的状态和逻辑。

## LandingPage - 首页

### 组件说明

首页是应用的主要入口页面，展示了品牌形象、产品分类、精选产品、装修灵感等内容。

### 功能特性

- 展示品牌 Hero 横幅
- 提供产品分类浏览
- 显示精选产品列表
- 展示装修灵感轮播
- 分享用户案例画廊

### 组件结构

```typescript
export function LandingPage() {
  return (
    <>
      <Header />
      <Hero />
      <BrowseRange />
      <Products />
      <Inspiration />
      <ShareSetup />
      <Footer />
    </>
  );
}
```

### 页面组成

1. **Header** - 导航栏（固定在顶部）
2. **Hero** - 主视觉横幅区域
3. **BrowseRange** - 产品分类浏览区
4. **Products** - 精选产品展示区（8个产品）
5. **Inspiration** - 房间灵感轮播区
6. **ShareSetup** - 用户案例画廊区
7. **Footer** - 页脚信息区

### 使用示例

```typescript
import { LandingPage } from './pages/LandingPage';

function App() {
  return <LandingPage />;
}
```

### 响应式设计

- **桌面端 (≥1024px)**: 完整布局，所有区域展示
- **平板端 (768px-1023px)**: 调整网格列数和间距
- **移动端 (<768px)**: 单列布局，堆叠展示

### 测试覆盖

```typescript
// LandingPage.test.tsx
describe('LandingPage', () => {
  it('应该渲染所有主要区域', () => {
    render(<LandingPage />);
    
    expect(screen.getByRole('banner')).toBeInTheDocument(); // Header
    expect(screen.getByText(/Browse The Range/i)).toBeInTheDocument();
    expect(screen.getByText(/Our Products/i)).toBeInTheDocument();
  });
});
```

---

## ShopPage - 商店页面

### 组件说明

商店页面提供完整的产品浏览功能，包括筛选、排序、视图切换和分页等功能。

### 功能特性

- 产品筛选（分类、价格范围）
- 产品排序（价格、名称）
- 视图模式切换（网格/列表）
- 每页显示数量调整
- 分页导航
- 产品数量统计

### 状态管理

```typescript
// 视图模式
const [viewMode, setViewMode] = useState<ViewMode>('grid');

// 筛选选项
const [filterOptions, setFilterOptions] = useState<FilterOptions>({});

// 排序方式
const [sortBy, setSortBy] = useState<SortOption>('default');

// 当前页码
const [currentPage, setCurrentPage] = useState(1);

// 每页显示数量
const [productsPerPage, setProductsPerPage] = useState(16);

// 筛选面板开关
const [isFilterOpen, setIsFilterOpen] = useState(false);
```

### 数据处理

```typescript
// 筛选产品
const filteredProducts = useMemo(() => {
  let result = [...PRODUCTS];
  
  // 应用分类筛选
  if (filterOptions.categories && filterOptions.categories.length > 0) {
    // 筛选逻辑
  }
  
  // 应用价格范围筛选
  if (filterOptions.priceRange) {
    result = result.filter(product => 
      product.price >= filterOptions.priceRange!.min &&
      product.price <= filterOptions.priceRange!.max
    );
  }
  
  return result;
}, [filterOptions]);

// 排序产品
const sortedProducts = useMemo(() => {
  const result = [...filteredProducts];
  
  switch (sortBy) {
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price);
    case 'name-asc':
      return result.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-desc':
      return result.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return result;
  }
}, [filteredProducts, sortBy]);

// 分页产品
const paginatedProducts = useMemo(() => {
  const startIndex = (currentPage - 1) * productsPerPage;
  return sortedProducts.slice(startIndex, startIndex + productsPerPage);
}, [sortedProducts, currentPage, productsPerPage]);
```

### 组件结构

```typescript
export function ShopPage() {
  // 状态和逻辑...
  
  return (
    <>
      <Header />
      <PageBanner 
        title="Shop"
        breadcrumbs={[
          { label: 'Home', path: '#home' },
          { label: 'Shop' }
        ]}
        backgroundImage="/assets/images/shop-banner.jpg"
      />
      <FilterBar 
        onFilterClick={() => setIsFilterOpen(true)}
        onViewChange={setViewMode}
        onShowChange={handleShowChange}
        onSortChange={setSortBy}
        currentView={viewMode}
        productsPerPage={productsPerPage}
        sortBy={sortBy}
        totalResults={sortedProducts.length}
        currentStart={currentStart}
        currentEnd={currentEnd}
      />
      <ProductGrid 
        products={paginatedProducts}
        viewMode={viewMode}
      />
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      <FeatureSection />
      <Footer />
      <FilterPanel 
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
      />
    </>
  );
}
```

### 事件处理

```typescript
// 切换每页显示数量
const handleShowChange = useCallback((count: number) => {
  setProductsPerPage(count);
  setCurrentPage(1); // 重置到第一页
}, []);

// 切换页码
const handlePageChange = useCallback((page: number) => {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, []);

// 应用筛选
const handleApplyFilters = useCallback((filters: FilterOptions) => {
  setFilterOptions(filters);
  setCurrentPage(1); // 重置到第一页
  setIsFilterOpen(false);
}, []);
```

### 计算属性

```typescript
// 总页数
const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

// 当前显示范围
const currentStart = (currentPage - 1) * productsPerPage + 1;
const currentEnd = Math.min(
  currentPage * productsPerPage,
  sortedProducts.length
);
```

### 使用示例

```typescript
import { ShopPage } from './pages/ShopPage';

// 通过路由导航到商店页
<a href="#shop">前往商店</a>
```

### 响应式设计

- **桌面端 (≥1024px)**: 4列网格布局
- **平板端 (768px-1023px)**: 3列网格布局
- **移动端 (640px-767px)**: 2列网格布局
- **小屏幕 (<640px)**: 1列布局

### 测试覆盖

```typescript
describe('ShopPage', () => {
  it('应该渲染产品列表', () => {
    render(<ShopPage />);
    expect(screen.getByText(/Shop/i)).toBeInTheDocument();
  });
  
  it('应该支持视图切换', () => {
    render(<ShopPage />);
    const gridButton = screen.getByLabelText(/Grid View/i);
    const listButton = screen.getByLabelText(/List View/i);
    
    fireEvent.click(listButton);
    // 验证列表视图
    
    fireEvent.click(gridButton);
    // 验证网格视图
  });
  
  it('应该支持排序', () => {
    render(<ShopPage />);
    const sortSelect = screen.getByLabelText(/Sort by/i);
    
    fireEvent.change(sortSelect, { target: { value: 'price-asc' } });
    // 验证按价格升序排序
  });
});
```

---

## ContactPage - 联系页面

### 组件说明

联系页面提供用户与商家沟通的渠道，包括联系信息展示和联系表单功能。

### 功能特性

- 显示公司联系信息（地址、电话、工作时间）
- 提供联系表单
- 表单验证（客户端）
- 表单提交处理
- 成功/错误消息显示
- 完整的可访问性支持

### 组件结构

```typescript
export function ContactPage() {
  return (
    <>
      <Header />
      <PageBanner 
        title="Contact"
        breadcrumbs={[
          { label: 'Home', path: '#home' },
          { label: 'Contact' }
        ]}
        backgroundImage="/assets/images/shop-banner.jpg"
        logo="/assets/images/meubel-house-logo.png"
      />
      <section className={styles.titleSection}>
        <h2>Get In Touch With Us</h2>
        <p>
          For More Information About Our Product & Services. 
          Please Feel Free To Drop Us An Email...
        </p>
      </section>
      <ContactContent />
      <FeatureSection />
      <Footer />
    </>
  );
}
```

### 页面组成

1. **Header** - 导航栏
2. **PageBanner** - 页面横幅（带 Logo）
3. **Title Section** - 标题和说明
4. **ContactContent** - 联系信息和表单容器
   - ContactInfo - 联系信息面板
   - ContactForm - 联系表单
5. **FeatureSection** - 特色服务区
6. **Footer** - 页脚

### 联系信息数据

```typescript
// src/constants/contact.ts
export const CONTACT_INFO = {
  address: {
    icon: '/assets/icons/location-icon.svg',
    title: 'Address',
    lines: [
      '236 5th SE Avenue,',
      'New York NY10000,',
      'United States'
    ]
  },
  phone: {
    icon: '/assets/icons/phone-icon.svg',
    title: 'Phone',
    lines: [
      'Mobile: +(84) 546-6789',
      'Hotline: +(84) 456-6789'
    ]
  },
  workingTime: {
    icon: '/assets/icons/clock-icon.svg',
    title: 'Working Time',
    lines: [
      'Monday-Friday: 9:00 - 22:00',
      'Saturday-Sunday: 9:00 - 21:00'
    ]
  }
};
```

### 表单验证规则

```typescript
interface ValidationRules {
  name: {
    required: true;
    minLength: 2;
    message: '姓名至少需要 2 个字符';
  };
  email: {
    required: true;
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    message: '请输入有效的邮箱地址';
  };
  message: {
    required: true;
    minLength: 10;
    message: '消息至少需要 10 个字符';
  };
}
```

### 表单处理流程

```typescript
// 1. 用户输入
const handleInputChange = (field: string, value: string) => {
  setFormData(prev => ({ ...prev, [field]: value }));
  // 清除该字段的错误
  if (errors[field]) {
    setErrors(prev => ({ ...prev, [field]: undefined }));
  }
};

// 2. 表单验证
const validateForm = (): boolean => {
  const newErrors: ContactFormErrors = {};
  
  if (!formData.name.trim() || formData.name.length < 2) {
    newErrors.name = '姓名至少需要 2 个字符';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email.trim() || !emailRegex.test(formData.email)) {
    newErrors.email = '请输入有效的邮箱地址';
  }
  
  if (!formData.message.trim() || formData.message.length < 10) {
    newErrors.message = '消息至少需要 10 个字符';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

// 3. 表单提交
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateForm()) {
    return;
  }
  
  try {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 显示成功消息
    setStatus({
      type: 'success',
      message: '感谢您的留言！我们会尽快回复。'
    });
    
    // 重置表单
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    // 5秒后自动隐藏成功消息
    setTimeout(() => {
      setStatus({ type: null, message: '' });
    }, 5000);
  } catch (error) {
    setStatus({
      type: 'error',
      message: '提交失败，请稍后重试。'
    });
  }
};
```

### 可访问性特性

```typescript
// ARIA 属性
<input
  type="text"
  id="name"
  name="name"
  value={formData.name}
  onChange={(e) => handleInputChange('name', e.target.value)}
  aria-required="true"
  aria-invalid={!!errors.name}
  aria-describedby={errors.name ? 'name-error' : undefined}
/>

// 错误消息
{errors.name && (
  <span 
    id="name-error" 
    className={styles.error}
    role="alert"
    aria-live="polite"
  >
    {errors.name}
  </span>
)}

// 成功消息
{status.type === 'success' && (
  <div 
    className={styles.success}
    role="status"
    aria-live="polite"
  >
    {status.message}
  </div>
)}
```

### 使用示例

```typescript
import { ContactPage } from './pages/ContactPage';

// 通过路由导航到联系页
<a href="#contact">联系我们</a>
```

### 响应式设计

- **桌面端 (≥1024px)**: 两列布局（联系信息 393px + 表单 635px）
- **平板端 (768px-1023px)**: 堆叠布局，全宽显示
- **移动端 (<768px)**: 单列布局，调整内边距

### 测试覆盖

```typescript
describe('ContactPage', () => {
  it('应该渲染联系信息和表单', () => {
    render(<ContactPage />);
    
    expect(screen.getByText(/Get In Touch With Us/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email address/i)).toBeInTheDocument();
  });
  
  it('应该验证必填字段', async () => {
    render(<ContactPage />);
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    
    fireEvent.click(submitButton);
    
    expect(await screen.findByText(/姓名至少需要 2 个字符/i)).toBeInTheDocument();
    expect(await screen.findByText(/请输入有效的邮箱地址/i)).toBeInTheDocument();
  });
  
  it('应该在输入时清除错误', async () => {
    render(<ContactPage />);
    const nameInput = screen.getByLabelText(/Your name/i);
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    
    // 触发验证错误
    fireEvent.click(submitButton);
    expect(await screen.findByText(/姓名至少需要 2 个字符/i)).toBeInTheDocument();
    
    // 输入内容
    await userEvent.type(nameInput, 'John Doe');
    
    // 错误应该被清除
    expect(screen.queryByText(/姓名至少需要 2 个字符/i)).not.toBeInTheDocument();
  });
  
  it('应该成功提交表单', async () => {
    render(<ContactPage />);
    
    await userEvent.type(screen.getByLabelText(/Your name/i), 'John Doe');
    await userEvent.type(screen.getByLabelText(/Email address/i), 'john@example.com');
    await userEvent.type(screen.getByLabelText(/Message/i), 'This is a test message');
    
    fireEvent.click(screen.getByRole('button', { name: /Submit/i }));
    
    expect(await screen.findByText(/感谢您的留言/i)).toBeInTheDocument();
  });
});
```

---

## 页面组件最佳实践

### 1. 状态提升

将共享状态提升到页面组件，通过 props 传递给子组件：

```typescript
// ✅ 好的做法
function ShopPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  
  return (
    <>
      <FilterBar onViewChange={setViewMode} currentView={viewMode} />
      <ProductGrid viewMode={viewMode} />
    </>
  );
}
```

### 2. 性能优化

使用 useMemo 和 useCallback 优化性能：

```typescript
// 缓存计算结果
const filteredProducts = useMemo(() => {
  return products.filter(matchesFilters);
}, [products, filters]);

// 缓存事件处理器
const handlePageChange = useCallback((page: number) => {
  setCurrentPage(page);
}, []);
```

### 3. 副作用管理

正确处理副作用和清理：

```typescript
useEffect(() => {
  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // 如果有需要清理的副作用
  return () => {
    // 清理逻辑
  };
}, [currentPage]);
```

### 4. 类型安全

为所有 props 和状态定义类型：

```typescript
interface ShopPageProps {
  className?: string;
}

type ViewMode = 'grid' | 'list';
type SortOption = 'default' | 'price-asc' | 'price-desc';
```

### 5. 测试覆盖

确保页面组件有完整的测试覆盖：

- 渲染测试
- 交互测试
- 状态变化测试
- 边界条件测试

---

**上一篇**: [架构设计](../02-architecture.md)  
**下一篇**: [布局组件](./layout.md)
