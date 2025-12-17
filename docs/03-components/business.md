# 业务组件文档

业务组件是实现具体业务功能的组件，包括产品展示、筛选、表单等核心业务逻辑。

## ProductCard - 产品卡片

### 组件说明

ProductCard 展示单个产品的信息，包括图片、名称、描述、价格和标签。支持悬停交互效果。

### 功能特性

- 产品图片展示
- 产品名称和描述
- 价格显示（支持原价和折扣价）
- 标签显示（New 或折扣百分比）
- 悬停交互效果

### Props API

```typescript
interface ProductCardProps {
  id: string;                   // 产品 ID
  image: string;                // 产品图片 URL
  name: string;                 // 产品名称
  description: string;          // 产品描述
  price: number;                // 当前价格
  originalPrice?: number;       // 原价（可选）
  label?: {                     // 标签（可选）
    type: 'new' | 'discount';  // 标签类型
    value?: string;            // 标签值（折扣百分比）
  };
}
```

### 组件实现

```typescript
export function ProductCard({
  id,
  image,
  name,
  description,
  price,
  originalPrice,
  label
}: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={name} className={styles.image} />
        {label && (
          <span className={`${styles.label} ${styles[label.type]}`}>
            {label.type === 'new' ? 'New' : label.value}
          </span>
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.priceContainer}>
          <span className={styles.price}>
            Rp {price.toLocaleString('id-ID')}
          </span>
          {originalPrice && (
            <span className={styles.originalPrice}>
              Rp {originalPrice.toLocaleString('id-ID')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
```

### 使用示例

```typescript
<ProductCard
  id="1"
  image="/assets/images/product-1.jpg"
  name="Syltherine"
  description="Stylish cafe chair"
  price={2500000}
  originalPrice={3500000}
  label={{ type: 'discount', value: '-30%' }}
/>
```

---

## ProductGrid - 产品网格

### 组件说明

ProductGrid 以网格或列表形式展示产品列表，支持响应式布局。

### 功能特性

- 网格视图（默认）
- 列表视图
- 响应式列数
- 自动适配布局

### Props API

```typescript
type ViewMode = 'grid' | 'list';

interface ProductGridProps {
  products: Product[];      // 产品数组
  viewMode: ViewMode;       // 视图模式
  className?: string;       // 自定义类名
}
```

### 组件实现

```typescript
export function ProductGrid({ 
  products, 
  viewMode, 
  className 
}: ProductGridProps) {
  return (
    <div className={`${styles.grid} ${styles[viewMode]} ${className || ''}`}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          id={product.id}
          image={product.image}
          name={product.name}
          description={product.description}
          price={product.price}
          originalPrice={product.originalPrice}
          label={product.label}
        />
      ))}
    </div>
  );
}
```

### 样式设计

```css
.grid {
  display: grid;
  gap: 2rem;
  padding: 2rem;
}

/* 网格视图 */
.grid.grid {
  grid-template-columns: repeat(4, 1fr);
}

/* 列表视图 */
.grid.list {
  grid-template-columns: 1fr;
}

/* 响应式断点 */
@media (max-width: 1024px) {
  .grid.grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .grid.grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .grid.grid {
    grid-template-columns: 1fr;
  }
}
```

---

## FilterPanel - 筛选面板

### 组件说明

FilterPanel 是侧滑出现的筛选面板，提供分类和价格范围筛选功能。

### 功能特性

- 侧滑动画
- 分类多选筛选
- 价格范围筛选
- 应用/清除功能
- 点击遮罩关闭

### Props API

```typescript
interface FilterOptions {
  categories?: string[];      // 选中的分类
  priceRange?: {              // 价格范围
    min: number;
    max: number;
  };
}

interface FilterPanelProps {
  isOpen: boolean;                              // 是否打开
  onClose: () => void;                          // 关闭回调
  onApplyFilters: (filters: FilterOptions) => void;  // 应用筛选回调
}
```

### 组件实现

```typescript
export function FilterPanel({ 
  isOpen, 
  onClose, 
  onApplyFilters 
}: FilterPanelProps) {
  const [tempFilters, setTempFilters] = useState<FilterOptions>({});

  const handleApply = () => {
    onApplyFilters(tempFilters);
  };

  const handleClear = () => {
    setTempFilters({});
  };

  if (!isOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <aside className={styles.panel}>
        <div className={styles.header}>
          <h2>筛选</h2>
          <button onClick={onClose} aria-label="关闭">×</button>
        </div>
        
        <div className={styles.content}>
          {/* 分类筛选 */}
          <section className={styles.section}>
            <h3>分类</h3>
            {/* 分类复选框 */}
          </section>
          
          {/* 价格筛选 */}
          <section className={styles.section}>
            <h3>价格范围</h3>
            {/* 价格输入框 */}
          </section>
        </div>
        
        <div className={styles.footer}>
          <button onClick={handleClear}>清除</button>
          <button onClick={handleApply}>应用</button>
        </div>
      </aside>
    </>
  );
}
```

---

## FilterBar - 筛选控制栏

### 组件说明

FilterBar 提供产品筛选、排序、视图切换和显示数量控制功能。

### 功能特性

- 筛选按钮
- 视图模式切换（网格/列表）
- 结果统计显示
- 每页显示数量选择
- 排序选择

### Props API

```typescript
type ViewMode = 'grid' | 'list';
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

interface FilterBarProps {
  onFilterClick: () => void;          // 筛选按钮点击
  onViewChange: (view: ViewMode) => void;  // 视图变化
  onShowChange: (count: number) => void;   // 显示数量变化
  onSortChange: (sort: SortOption) => void;  // 排序变化
  currentView: ViewMode;              // 当前视图
  productsPerPage: number;            // 每页数量
  sortBy: SortOption;                 // 当前排序
  totalResults: number;               // 总结果数
  currentStart: number;               // 当前起始
  currentEnd: number;                 // 当前结束
}
```

### 组件实现

```typescript
export function FilterBar({
  onFilterClick,
  onViewChange,
  onShowChange,
  onSortChange,
  currentView,
  productsPerPage,
  sortBy,
  totalResults,
  currentStart,
  currentEnd
}: FilterBarProps) {
  return (
    <div className={styles.filterBar}>
      <div className={styles.left}>
        <button onClick={onFilterClick} className={styles.filterButton}>
          <img src="/assets/icons/filter-icon.svg" alt="" />
          筛选
        </button>
        
        <div className={styles.viewButtons}>
          <button
            onClick={() => onViewChange('grid')}
            className={currentView === 'grid' ? styles.active : ''}
            aria-label="网格视图"
          >
            <img src="/assets/icons/grid-icon.svg" alt="" />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={currentView === 'list' ? styles.active : ''}
            aria-label="列表视图"
          >
            <img src="/assets/icons/list-icon.svg" alt="" />
          </button>
        </div>
        
        <div className={styles.results}>
          显示 {currentStart}–{currentEnd} / 共 {totalResults} 个结果
        </div>
      </div>
      
      <div className={styles.right}>
        <label>
          每页显示
          <select
            value={productsPerPage}
            onChange={(e) => onShowChange(Number(e.target.value))}
          >
            <option value={16}>16</option>
            <option value={24}>24</option>
            <option value={32}>32</option>
          </select>
        </label>
        
        <label>
          排序
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="default">默认</option>
            <option value="price-asc">价格：低到高</option>
            <option value="price-desc">价格：高到低</option>
            <option value="name-asc">名称：A-Z</option>
            <option value="name-desc">名称：Z-A</option>
          </select>
        </label>
      </div>
    </div>
  );
}
```

---

## ContactForm - 联系表单

### 组件说明

ContactForm 提供用户联系功能，包含表单验证、错误处理和提交反馈。

### 功能特性

- 表单字段验证
- 实时错误提示
- 提交状态反馈
- 成功后重置表单
- 完整的可访问性支持

### Props API

```typescript
interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactFormStatus {
  type: 'success' | 'error' | null;
  message: string;
}

// ContactForm 不接受 props，状态完全内部管理
```

### 组件实现

```typescript
export function ContactForm() {
  // 表单数据
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // 验证错误
  const [errors, setErrors] = useState<ContactFormErrors>({});

  // 提交状态
  const [status, setStatus] = useState<ContactFormStatus>({
    type: null,
    message: ''
  });

  // 验证表单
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

  // 处理输入变化
  const handleChange = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // 清除该字段的错误
    if (errors[field as keyof ContactFormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // 处理提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      // 模拟 API 调用
      await new Promise(resolve => setTimeout(resolve, 1000));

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

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* 姓名字段 */}
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Your name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className={errors.name ? styles.inputError : styles.input}
          placeholder="Abc"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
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
      </div>

      {/* 邮箱字段 */}
      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          className={errors.email ? styles.inputError : styles.input}
          placeholder="Abc@def.com"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <span
            id="email-error"
            className={styles.error}
            role="alert"
            aria-live="polite"
          >
            {errors.email}
          </span>
        )}
      </div>

      {/* 主题字段 */}
      <div className={styles.field}>
        <label htmlFor="subject" className={styles.label}>
          Subject (Optional)
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          className={styles.input}
          placeholder="This is optional"
        />
      </div>

      {/* 消息字段 */}
      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          className={errors.message ? styles.textareaError : styles.textarea}
          placeholder="Hi! I'd like to ask about"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <span
            id="message-error"
            className={styles.error}
            role="alert"
            aria-live="polite"
          >
            {errors.message}
          </span>
        )}
      </div>

      {/* 提交按钮 */}
      <button type="submit" className={styles.submitButton}>
        Submit
      </button>

      {/* 状态消息 */}
      {status.type && (
        <div
          className={styles[status.type]}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </div>
      )}
    </form>
  );
}
```

### 验证规则

| 字段    | 验证规则                      | 错误消息                 |
|---------|------------------------------|-------------------------|
| name    | 必填，最少 2 字符             | "姓名至少需要 2 个字符"  |
| email   | 必填，邮箱格式验证            | "请输入有效的邮箱地址"   |
| subject | 可选                         | -                       |
| message | 必填，最少 10 字符            | "消息至少需要 10 个字符" |

### 使用示例

```typescript
import { ContactForm } from '@/components/ContactForm';

function ContactPage() {
  return (
    <div className="contact-content">
      <ContactInfo />
      <ContactForm />
    </div>
  );
}
```

---

## ContactInfo - 联系信息

### 组件说明

ContactInfo 展示公司的联系信息，包括地址、电话和工作时间。

### 功能特性

- 地址信息展示
- 电话号码展示
- 工作时间展示
- 图标配合文字

### 组件实现

```typescript
export function ContactInfo() {
  return (
    <div className={styles.contactInfo}>
      {/* 地址 */}
      <div className={styles.infoItem}>
        <img 
          src="/assets/icons/location-icon.svg" 
          alt="" 
          className={styles.icon}
        />
        <div className={styles.infoContent}>
          <h3 className={styles.infoTitle}>Address</h3>
          <p className={styles.infoText}>
            236 5th SE Avenue,<br />
            New York NY10000,<br />
            United States
          </p>
        </div>
      </div>

      {/* 电话 */}
      <div className={styles.infoItem}>
        <img 
          src="/assets/icons/phone-icon.svg" 
          alt="" 
          className={styles.icon}
        />
        <div className={styles.infoContent}>
          <h3 className={styles.infoTitle}>Phone</h3>
          <p className={styles.infoText}>
            Mobile: +(84) 546-6789<br />
            Hotline: +(84) 456-6789
          </p>
        </div>
      </div>

      {/* 工作时间 */}
      <div className={styles.infoItem}>
        <img 
          src="/assets/icons/clock-icon.svg" 
          alt="" 
          className={styles.icon}
        />
        <div className={styles.infoContent}>
          <h3 className={styles.infoTitle}>Working Time</h3>
          <p className={styles.infoText}>
            Monday-Friday: 9:00 - 22:00<br />
            Saturday-Sunday: 9:00 - 21:00
          </p>
        </div>
      </div>
    </div>
  );
}
```

---

## 业务组件最佳实践

### 1. 表单处理

- 使用 `noValidate` 禁用浏览器默认验证
- 实现自定义客户端验证
- 输入时清除错误信息
- 在相应字段下显示错误消息
- 使用 ARIA 属性提升可访问性

### 2. 状态管理

- 使用 `useState` 管理本地状态
- 使用 `useMemo` 优化计算密集型操作
- 使用 `useCallback` 优化事件处理器
- 避免不必要的状态更新

### 3. 用户反馈

- 提供清晰的加载状态
- 显示成功/错误消息
- 使用适当的动画过渡
- 自动隐藏临时消息

### 4. 可访问性

- 使用正确的 ARIA 属性
- 提供清晰的标签
- 支持键盘导航
- 确保色彩对比度

### 5. 错误处理

- 捕获并处理所有错误
- 提供有意义的错误消息
- 允许用户重试操作
- 记录错误用于调试

---

**上一篇**: [布局组件](./layout.md)  
**下一篇**: [通用组件](./common.md)
