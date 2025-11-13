import type { PaginationProps } from '../../types';
import styles from './Pagination.module.css';

/**
 * Pagination 组件
 * 
 * 提供页面导航控件
 */
export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const handlePageClick = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // 生成页码数组（显示前3页）
  const pageNumbers = Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1);

  return (
    <div className={styles.pagination}>
      {pageNumbers.map((page) => (
        <button
          key={page}
          className={`${styles.pageButton} ${page === currentPage ? styles.active : ''}`}
          onClick={() => handlePageClick(page)}
          aria-label={`Page ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      
      <button
        className={styles.nextButton}
        onClick={handleNextClick}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        Next
      </button>
    </div>
  );
};
