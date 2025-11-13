import { useState, useMemo, useCallback } from 'react';
import type { ShopPageProps, SortOption, ViewMode, FilterOptions } from '../types';
import { products } from '../constants/products';
import { Header } from '../components/Header/Header';
import { PageBanner } from '../components/PageBanner';
import { FilterBar } from '../components/FilterBar';
import { ProductGrid } from '../components/ProductGrid';
import { Pagination } from '../components/Pagination';
import { FeatureSection } from '../components/FeatureSection';
import { FilterPanel } from '../components/FilterPanel';
import Footer from '../components/Footer/Footer';
import styles from './ShopPage.module.css';

/**
 * ShopPage 组件
 * 
 * 商店页面主组件，管理产品列表、筛选、排序和分页
 */
export const ShopPage = ({ className }: ShopPageProps) => {
  // 状态管理
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage, setProductsPerPage] = useState(16);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({});

  // 背景图片
  const bannerImage = 'http://localhost:3845/assets/1461f3d6ff74c027a1888544144abe4be6e02cbf.png';

  // 面包屑导航
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Shop' }
  ];

  // 扩展产品列表以显示更多产品（模拟32个产品）
  const allProducts = useMemo(() => {
    const extended = [...products, ...products, ...products, ...products];
    return extended.slice(0, 32);
  }, []);

  // 筛选逻辑
  const filteredProducts = useMemo(() => {
    let filtered = [...allProducts];

    // 按类别筛选（这里简化处理，实际应该根据产品的类别属性）
    if (filters.categories && filters.categories.length > 0) {
      // 由于示例产品没有类别属性，这里保留所有产品
      // 在实际应用中应该: filtered = filtered.filter(p => filters.categories?.includes(p.category))
    }

    // 按价格范围筛选
    if (filters.priceRange) {
      filtered = filtered.filter(p => 
        p.price >= filters.priceRange!.min && p.price <= filters.priceRange!.max
      );
    }

    return filtered;
  }, [allProducts, filters]);

  // 排序逻辑
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  // 分页逻辑
  const { paginatedProducts, totalPages, currentStart, currentEnd } = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginated = sortedProducts.slice(startIndex, endIndex);
    const total = Math.ceil(sortedProducts.length / productsPerPage);
    
    return {
      paginatedProducts: paginated,
      totalPages: total,
      currentStart: startIndex + 1,
      currentEnd: Math.min(endIndex, sortedProducts.length)
    };
  }, [sortedProducts, currentPage, productsPerPage]);

  // 事件处理器
  const handleFilterClick = useCallback(() => {
    setFilterOpen(!filterOpen);
  }, [filterOpen]);

  const handleViewChange = useCallback((view: ViewMode) => {
    setViewMode(view);
  }, []);

  const handleShowChange = useCallback((count: number) => {
    setProductsPerPage(count);
    setCurrentPage(1); // 重置到第一页
  }, []);

  const handleSortChange = useCallback((sort: SortOption) => {
    setSortBy(sort);
    setCurrentPage(1); // 重置到第一页
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleApplyFilters = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
    setCurrentPage(1); // 重置到第一页
  }, []);

  return (
    <div className={`${styles.shopPage} ${className || ''}`}>
      <Header />
      
      <PageBanner
        title="Shop"
        breadcrumbs={breadcrumbs}
        backgroundImage={bannerImage}
      />

      <FilterBar
        onFilterClick={handleFilterClick}
        onViewChange={handleViewChange}
        onShowChange={handleShowChange}
        onSortChange={handleSortChange}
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
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  );
};
