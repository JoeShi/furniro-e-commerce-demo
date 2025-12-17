# API 规范

本文档提供 Furniro 项目的数据结构、接口规范、错误处理和状态管理方法。

## 数据结构

### Product - 产品

产品数据结构定义了电商平台中商品的基本信息。

```typescript
/**
 * 产品类型定义
 */
export interface Product {
  id: string;                   // 产品唯一标识符
  name: string;                 // 产品名称
  description: string;          // 产品描述
  price: number;                // 当前价格（单位：印尼盾）
  originalPrice?: number;       // 原价（可选，用于显示折扣）
  image: string;                // 产品图片 URL
  label?: {                     // 产品标签（可选）
    type: 'new' | 'discount';  // 标签类型：新品或折扣
    value?: string;            // 标签值（折扣百分比，如 "-30%"）
  };
}
```

**使用示例**：

```typescript
const product: Product = {
  id: '1',
  name: 'Syltherine',
  description: 'Stylish cafe chair',
  price: 2500000,
  originalPrice: 3500000,
  image: '/assets/images/product-1.jpg',
  label: {
    type: 'discount',
    value: '-30%'
  }
};
```

### Category - 分类

产品分类数据结构。

```typescript
/**
 * 类别类型定义
 */
export interface Category {
  id: string;      // 分类唯一标识符
  name: string;    // 分类名称
  image: string;   // 分类展示图片 URL
}
```

**使用示例**：

```typescript
const category: Category = {
  id: '1',
  name: 'Dining',
  image: '/assets/images/dining.jpg'
};
```

### InspirationRoom - 灵感房间

房间灵感展示数据结构。

```typescript
/**
 * 灵感房间类型定义
 */
export interface InspirationRoom {
  id: string;        // 房间唯一标识符
  image: string;     // 房间图片 URL
  roomType: string;  // 房间类型（如 "Bed Room", "Living Room"）
  title: string;     // 房间标题/描述
}
```

**使用示例**：

```typescript
const room: InspirationRoom = {
  id: '1',
  image: '/assets/images/inspiration-1.jpg',
  roomType: 'Bed Room',
  title: 'Inner Peace'
};
```

### GalleryImage - 画廊图片

画廊/分享区图片数据结构。

```typescript
/**
 * 画廊图片类型定义
 */
export interface GalleryImage {
  id: string;       // 图片唯一标识符
  src: string;      // 图片源 URL
  alt: string;      // 图片替代文本
  width: number;    // 图片宽度（用于布局）
  height: number;   // 图片高度（用于布局）
}
```

### Feature - 特色服务

服务特色数据结构。

```typescript
/**
 * 特色服务类型定义
 */
export interface Feature {
  icon: string;         // 图标 URL
  title: string;        // 特色标题
  description: string;  // 特色描述
}
```

**使用示例**：

```typescript
const feature: Feature = {
  icon: '/assets/icons/quality-icon.svg',
  title: 'High Quality',
  description: 'crafted from top materials'
};
```

### ContactFormData - 联系表单数据

联系表单提交数据结构。

```typescript
/**
 * 联系表单字段数据
 */
export interface ContactFormData {
  name: string;       // 姓名
  email: string;      // 邮箱地址
  subject: string;    // 主题（可选）
  message: string;    // 消息内容
}
```

### ContactFormErrors - 表单验证错误

表单验证错误结构。

```typescript
/**
 * 联系表单验证错误
 */
export interface ContactFormErrors {
  name?: string;      // 姓名字段错误消息
  email?: string;     // 邮箱字段错误消息
  message?: string;   // 消息字段错误消息
}
```

### ContactFormStatus - 表单提交状态

表单提交状态结构。

```typescript
/**
 * 联系表单提交状态
 */
export interface ContactFormStatus {
  type: 'success' | 'error' | null;  // 状态类型
  message: string;                   // 状态消息
}
```

## 类型别名

### ViewMode - 视图模式

```typescript
/**
 * 视图模式
 */
export type ViewMode = 'grid' | 'list';
```

### SortOption - 排序选项

```typescript
/**
 * 排序选项
 */
export type SortOption = 
  | 'default'      // 默认排序
  | 'price-asc'    // 价格升序
  | 'price-desc'   // 价格降序
  | 'name-asc'     // 名称升序 (A-Z)
  | 'name-desc';   // 名称降序 (Z-A)
```

### Page - 页面类型

```typescript
/**
 * 页面类型
 */
export type Page = 'home' | 'shop' | 'contact';
```

## 组件 Props 接口

### 页面组件 Props

```typescript
/**
 * ShopPage 组件属性
 */
export interface ShopPageProps {
  className?: string;
}

/**
 * ContactPage 组件属性
 */
export interface ContactPageProps {
  className?: string;
}

/**
 * LandingPage 组件属性
 */
export interface LandingPageProps {
  className?: string;
}
```

### 布局组件 Props

```typescript
/**
 * Header 组件属性
 */
export interface HeaderProps {
  className?: string;
}

/**
 * Footer 组件属性
 */
export interface FooterProps {
  className?: string;
}

/**
 * PageBanner 组件属性
 */
export interface PageBannerProps {
  title: string;                  // 页面标题
  breadcrumbs: Breadcrumb[];      // 面包屑导航
  backgroundImage: string;        // 背景图片 URL
  logo?: string;                  // 可选的 Logo URL
}

/**
 * 面包屑项
 */
export interface Breadcrumb {
  label: string;    // 显示文本
  path?: string;    // 链接路径（可选）
}
```

### 业务组件 Props

```typescript
/**
 * ProductCard 组件属性
 */
export interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  label?: {
    type: 'new' | 'discount';
    value?: string;
  };
}

/**
 * ProductGrid 组件属性
 */
export interface ProductGridProps {
  products: Product[];    // 产品数组
  viewMode: ViewMode;     // 视图模式
  className?: string;     // 自定义类名
}

/**
 * FilterBar 组件属性
 */
export interface FilterBarProps {
  onFilterClick: () => void;                  // 筛选按钮点击回调
  onViewChange: (view: ViewMode) => void;     // 视图变化回调
  onShowChange: (count: number) => void;      // 显示数量变化回调
  onSortChange: (sort: SortOption) => void;   // 排序变化回调
  currentView: ViewMode;                      // 当前视图模式
  productsPerPage: number;                    // 每页产品数
  sortBy: SortOption;                         // 当前排序方式
  totalResults: number;                       // 总结果数
  currentStart: number;                       // 当前起始位置
  currentEnd: number;                         // 当前结束位置
}

/**
 * FilterPanel 组件属性
 */
export interface FilterPanelProps {
  isOpen: boolean;                                    // 是否打开
  onClose: () => void;                                // 关闭回调
  onApplyFilters: (filters: FilterOptions) => void;   // 应用筛选回调
}

/**
 * 筛选选项
 */
export interface FilterOptions {
  categories?: string[];    // 选中的分类
  priceRange?: {           // 价格范围
    min: number;
    max: number;
  };
}
```

### 通用组件 Props

```typescript
/**
 * Pagination 组件属性
 */
export interface PaginationProps {
  currentPage: number;                    // 当前页码
  totalPages: number;                     // 总页数
  onPageChange: (page: number) => void;   // 页码变化回调
}

/**
 * FeatureCard 组件属性
 */
export interface FeatureCardProps {
  icon: string;         // 图标 URL
  title: string;        // 标题
  description: string;  // 描述
}

/**
 * FeatureSection 组件属性
 */
export interface FeatureSectionProps {
  className?: string;
}
```

## 常量数据

### 产品数据

产品数据存储在 `src/constants/products.ts`：

```typescript
import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    price: 2500000,
    originalPrice: 3500000,
    image: '/assets/images/syltherine.jpg',
    label: {
      type: 'discount',
      value: '-30%'
    }
  },
  // ... 更多产品
];
```

### 特色服务数据

特色服务数据存储在 `src/constants/features.ts`：

```typescript
import { Feature } from '../types';

export const FEATURES: Feature[] = [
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

### 联系信息数据

联系信息数据存储在 `src/constants/contact.ts`：

```typescript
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

## 状态管理

### 本地状态管理

当前项目使用 React 内置的状态管理方案：

#### useState

用于组件本地状态：

```typescript
// 简单状态
const [count, setCount] = useState(0);

// 对象状态
const [formData, setFormData] = useState<ContactFormData>({
  name: '',
  email: '',
  subject: '',
  message: ''
});

// 更新对象状态（不可变更新）
setFormData(prev => ({
  ...prev,
  name: 'New Name'
}));
```

#### useMemo

用于缓存计算值：

```typescript
// 筛选和排序产品
const filteredProducts = useMemo(() => {
  let result = [...products];
  
  // 应用筛选
  if (filters.categories) {
    result = result.filter(p => 
      filters.categories!.includes(p.category)
    );
  }
  
  // 应用排序
  switch (sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
  }
  
  return result;
}, [products, filters, sortBy]);
```

#### useCallback

用于缓存事件处理函数：

```typescript
// 页码变化处理
const handlePageChange = useCallback((page: number) => {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}, []);

// 表单提交处理
const handleSubmit = useCallback(async (e: React.FormEvent) => {
  e.preventDefault();
  
  if (!validateForm()) {
    return;
  }
  
  try {
    // 提交逻辑
    await submitForm(formData);
    setStatus({ type: 'success', message: '提交成功' });
  } catch (error) {
    setStatus({ type: 'error', message: '提交失败' });
  }
}, [formData]);
```

### 状态提升模式

将共享状态提升到最近的公共父组件：

```typescript
// ShopPage 管理共享状态
function ShopPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [currentPage, setCurrentPage] = useState(1);
  
  return (
    <>
      <FilterBar 
        currentView={viewMode}
        sortBy={sortBy}
        onViewChange={setViewMode}
        onSortChange={setSortBy}
      />
      <ProductGrid 
        products={paginatedProducts}
        viewMode={viewMode}
      />
      <Pagination 
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
```

### 未来扩展：全局状态管理

当应用复杂度增加时，可以引入全局状态管理方案：

#### Context API

```typescript
// 创建 Context
const AppContext = createContext<AppState | null>(null);

// Provider 组件
export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  
  const value = {
    cart,
    user,
    addToCart: (item: Product) => {
      // 逻辑
    },
    removeFromCart: (id: string) => {
      // 逻辑
    }
  };
  
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// 自定义 Hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
```

#### Zustand（推荐）

```typescript
import create from 'zustand';

interface AppStore {
  cart: CartItem[];
  addToCart: (item: Product) => void;
  removeFromCart: (id: string) => void;
}

export const useStore = create<AppStore>((set) => ({
  cart: [],
  addToCart: (item) => 
    set((state) => ({ cart: [...state.cart, item] })),
  removeFromCart: (id) => 
    set((state) => ({ 
      cart: state.cart.filter(item => item.id !== id) 
    }))
}));

// 在组件中使用
function Component() {
  const { cart, addToCart } = useStore();
  // ...
}
```

## 数据验证

### 表单验证

```typescript
/**
 * 验证邮箱格式
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 验证联系表单
 */
export function validateContactForm(
  data: ContactFormData
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  
  // 验证姓名
  if (!data.name.trim() || data.name.length < 2) {
    errors.name = '姓名至少需要 2 个字符';
  }
  
  // 验证邮箱
  if (!data.email.trim() || !validateEmail(data.email)) {
    errors.email = '请输入有效的邮箱地址';
  }
  
  // 验证消息
  if (!data.message.trim() || data.message.length < 10) {
    errors.message = '消息至少需要 10 个字符';
  }
  
  return errors;
}
```

### 类型守卫

```typescript
/**
 * 检查是否为有效产品
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  
  const obj = value as Record<string, unknown>;
  
  return (
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.price === 'number' &&
    typeof obj.image === 'string'
  );
}

/**
 * 检查是否为有效的排序选项
 */
export function isSortOption(value: string): value is SortOption {
  return [
    'default',
    'price-asc',
    'price-desc',
    'name-asc',
    'name-desc'
  ].includes(value);
}
```

## 错误处理

### 错误类型

```typescript
/**
 * 应用错误基类
 */
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * 验证错误
 */
export class ValidationError extends AppError {
  constructor(message: string, public fields: Record<string, string>) {
    super(message, 'VALIDATION_ERROR', 400);
    this.name = 'ValidationError';
  }
}

/**
 * 网络错误
 */
export class NetworkError extends AppError {
  constructor(message: string = '网络请求失败') {
    super(message, 'NETWORK_ERROR', 0);
    this.name = 'NetworkError';
  }
}
```

### 错误处理函数

```typescript
/**
 * 处理 API 错误
 */
export function handleApiError(error: unknown): string {
  if (error instanceof ValidationError) {
    return Object.values(error.fields).join(', ');
  }
  
  if (error instanceof NetworkError) {
    return '网络连接失败，请检查您的网络';
  }
  
  if (error instanceof AppError) {
    return error.message;
  }
  
  return '发生未知错误，请稍后重试';
}
```

### 错误边界组件

```typescript
/**
 * 错误边界组件
 */
export class ErrorBoundary extends React.Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // 发送到错误追踪服务
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>出错了</h2>
          <p>抱歉，应用遇到了一个错误。</p>
          <button onClick={() => window.location.reload()}>
            刷新页面
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

## API 集成准备

### API 客户端配置

```typescript
// src/api/client.ts

/**
 * API 基础 URL
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/**
 * API 请求配置
 */
interface RequestConfig extends RequestInit {
  params?: Record<string, string>;
}

/**
 * API 客户端
 */
export class ApiClient {
  private baseURL: string;
  
  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }
  
  /**
   * 发送 GET 请求
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    const url = new URL(endpoint, this.baseURL);
    
    if (config?.params) {
      Object.entries(config.params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }
    
    const response = await fetch(url.toString(), {
      ...config,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...config?.headers
      }
    });
    
    if (!response.ok) {
      throw new NetworkError(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return response.json();
  }
  
  /**
   * 发送 POST 请求
   */
  async post<T>(endpoint: string, data?: unknown, config?: RequestConfig): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...config,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...config?.headers
      },
      body: data ? JSON.stringify(data) : undefined
    });
    
    if (!response.ok) {
      throw new NetworkError(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return response.json();
  }
}

// 导出单例实例
export const apiClient = new ApiClient();
```

### API 服务示例

```typescript
// src/api/products.ts

/**
 * 获取所有产品
 */
export async function fetchProducts(): Promise<Product[]> {
  return apiClient.get<Product[]>('/products');
}

/**
 * 获取单个产品
 */
export async function fetchProduct(id: string): Promise<Product> {
  return apiClient.get<Product>(`/products/${id}`);
}

/**
 * 搜索产品
 */
export async function searchProducts(query: string): Promise<Product[]> {
  return apiClient.get<Product[]>('/products/search', {
    params: { q: query }
  });
}
```

---

**上一篇**: [测试指南](./07-testing.md)  
**返回**: [文档首页](./README.md)
