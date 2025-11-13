/**
 * 产品类型定义
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  label?: {
    type: 'new' | 'discount';
    value?: string; // 折扣百分比，如 "-30%"
  };
}

/**
 * 类别类型定义
 */
export interface Category {
  id: string;
  name: string;
  image: string;
}

/**
 * 灵感房间类型定义
 */
export interface InspirationRoom {
  id: string;
  image: string;
  roomType: string;
  title: string;
}

/**
 * 画廊图片类型定义
 */
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Header 组件属性
 */
export interface HeaderProps {
  className?: string;
}

/**
 * Hero 组件属性
 */
export interface HeroProps {
  className?: string;
}

/**
 * BrowseRange 组件属性
 */
export interface BrowseRangeProps {
  className?: string;
}

/**
 * CategoryCard 组件属性
 */
export interface CategoryCardProps {
  image: string;
  title: string;
  alt: string;
}

/**
 * Products 组件属性
 */
export interface ProductsProps {
  className?: string;
}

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
 * Inspiration 组件属性
 */
export interface InspirationProps {
  className?: string;
}

/**
 * InspirationSlide 类型定义
 */
export interface InspirationSlide {
  id: string;
  image: string;
  roomType: string;
  title: string;
}

/**
 * ShareSetup 组件属性
 */
export interface ShareSetupProps {
  className?: string;
}

/**
 * Footer 组件属性
 */
export interface FooterProps {
  className?: string;
}

/**
 * Shop 页面相关类型定义
 */

/**
 * 排序选项
 */
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

/**
 * 视图模式
 */
export type ViewMode = 'grid' | 'list';

/**
 * 面包屑项
 */
export interface Breadcrumb {
  label: string;
  path?: string;
}

/**
 * 特色服务
 */
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

/**
 * ShopPage 组件属性
 */
export interface ShopPageProps {
  className?: string;
}

/**
 * PageBanner 组件属性
 */
export interface PageBannerProps {
  title: string;
  breadcrumbs: Breadcrumb[];
  backgroundImage: string;
  logo?: string; // 可选的 logo 图片 URL
}

/**
 * FilterBar 组件属性
 */
export interface FilterBarProps {
  onFilterClick: () => void;
  onViewChange: (view: ViewMode) => void;
  onShowChange: (count: number) => void;
  onSortChange: (sort: SortOption) => void;
  currentView: ViewMode;
  productsPerPage: number;
  sortBy: SortOption;
  totalResults: number;
  currentStart: number;
  currentEnd: number;
}

/**
 * ProductGrid 组件属性
 */
export interface ProductGridProps {
  products: Product[];
  viewMode: ViewMode;
  className?: string;
}

/**
 * Pagination 组件属性
 */
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * FeatureSection 组件属性
 */
export interface FeatureSectionProps {
  className?: string;
}

/**
 * FeatureCard 组件属性
 */
export interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

/**
 * FilterPanel 组件属性
 */
export interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
}

/**
 * 筛选选项
 */
export interface FilterOptions {
  categories?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
}

/**
 * 联系表单字段数据
 */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * 联系表单验证错误
 */
export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * 联系表单提交状态
 */
export interface ContactFormStatus {
  type: 'success' | 'error' | null;
  message: string;
}
