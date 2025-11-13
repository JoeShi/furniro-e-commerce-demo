import type { FilterBarProps } from '../../types';
import styles from './FilterBar.module.css';

/**
 * FilterBar 组件
 * 
 * 提供筛选、排序和视图切换控件
 */
export const FilterBar = ({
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
}: FilterBarProps) => {
  const filterIcon = 'http://localhost:3845/assets/e609f845ca2a431e40c39c8563d29bbaf34fd8dd.svg';
  const gridIcon = 'http://localhost:3845/assets/24ad7f8814746698d9525245f9f01d51daebb4b3.svg';
  const listIcon = 'http://localhost:3845/assets/76b279c59b151fc02a8f57e225895fcb7ff21c80.svg';

  return (
    <div className={styles.filterBar}>
      <div className={styles.container}>
        {/* 左侧：筛选和视图切换 */}
        <div className={styles.leftSection}>
          <button 
            className={styles.filterButton}
            onClick={onFilterClick}
            aria-label="Open filters"
          >
            <img src={filterIcon} alt="" className={styles.filterIcon} />
            <span>Filter</span>
          </button>

          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewButton} ${currentView === 'grid' ? styles.active : ''}`}
              onClick={() => onViewChange('grid')}
              aria-label="Grid view"
              aria-pressed={currentView === 'grid'}
            >
              <img src={gridIcon} alt="" className={styles.viewIcon} />
            </button>
            <button
              className={`${styles.viewButton} ${currentView === 'list' ? styles.active : ''}`}
              onClick={() => onViewChange('list')}
              aria-label="List view"
              aria-pressed={currentView === 'list'}
            >
              <img src={listIcon} alt="" className={styles.viewIcon} />
            </button>
          </div>

          <div className={styles.divider} />

          <p className={styles.results}>
            Showing {currentStart}–{currentEnd} of {totalResults} results
          </p>
        </div>

        {/* 右侧：显示数量和排序 */}
        <div className={styles.rightSection}>
          <label className={styles.controlLabel}>
            <span>Show</span>
            <select
              className={styles.select}
              value={productsPerPage}
              onChange={(e) => onShowChange(Number(e.target.value))}
            >
              <option value="8">8</option>
              <option value="16">16</option>
              <option value="32">32</option>
            </select>
          </label>

          <label className={styles.controlLabel}>
            <span>Short by</span>
            <select
              className={styles.select}
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as any)}
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};
