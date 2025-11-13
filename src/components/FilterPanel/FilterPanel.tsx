import { useState } from 'react';
import type { FilterPanelProps, FilterOptions } from '../../types';
import styles from './FilterPanel.module.css';

/**
 * FilterPanel 组件
 * 
 * 筛选面板，提供类别和价格范围筛选选项
 */
export const FilterPanel = ({ isOpen, onClose, onApplyFilters }: FilterPanelProps) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000000 });

  const categories = [
    'Dining',
    'Living',
    'Bedroom',
    'Office',
    'Outdoor'
  ];

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleApply = () => {
    const filters: FilterOptions = {
      categories: selectedCategories.length > 0 ? selectedCategories : undefined,
      priceRange: {
        min: priceRange.min,
        max: priceRange.max
      }
    };
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    setSelectedCategories([]);
    setPriceRange({ min: 0, max: 10000000 });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* 背景遮罩 */}
      <div className={styles.overlay} onClick={onClose} />
      
      {/* 筛选面板 */}
      <div className={styles.filterPanel}>
        <div className={styles.header}>
          <h2 className={styles.title}>Filters</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close filters"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          {/* 类别筛选 */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Category</h3>
            <div className={styles.checkboxGroup}>
              {categories.map(category => (
                <label key={category} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryToggle(category)}
                    className={styles.checkbox}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 价格范围筛选 */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Price Range</h3>
            <div className={styles.priceInputs}>
              <div className={styles.inputGroup}>
                <label htmlFor="minPrice">Min</label>
                <input
                  id="minPrice"
                  type="number"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                  className={styles.priceInput}
                  min="0"
                />
              </div>
              <span className={styles.separator}>-</span>
              <div className={styles.inputGroup}>
                <label htmlFor="maxPrice">Max</label>
                <input
                  id="maxPrice"
                  type="number"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                  className={styles.priceInput}
                  min="0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className={styles.footer}>
          <button
            className={styles.resetButton}
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            className={styles.applyButton}
            onClick={handleApply}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};
