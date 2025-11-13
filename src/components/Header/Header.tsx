/**
 * Header 组件
 * 
 * 显示导航栏，包含品牌标志、导航链接和用户操作图标
 * 
 * @param {HeaderProps} props - 组件属性
 * @returns {JSX.Element} Header 组件
 * 
 * @example
 * <Header />
 */

import styles from './Header.module.css';

interface HeaderProps {
  className?: string;
}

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
          <button 
            className={styles.iconButton} 
            aria-label="Account"
            title="Account"
          >
            <img 
              src="/assets/icons/account-icon.svg" 
              alt="" 
              className={styles.icon}
            />
          </button>
          <button 
            className={styles.iconButton} 
            aria-label="Search"
            title="Search"
          >
            <img 
              src="/assets/icons/search-icon.svg" 
              alt="" 
              className={styles.icon}
            />
          </button>
          <button 
            className={styles.iconButton} 
            aria-label="Wishlist"
            title="Wishlist"
          >
            <img 
              src="/assets/icons/heart-icon.svg" 
              alt="" 
              className={styles.icon}
            />
          </button>
          <button 
            className={styles.iconButton} 
            aria-label="Shopping Cart"
            title="Shopping Cart"
          >
            <img 
              src="/assets/icons/cart-icon.svg" 
              alt="" 
              className={styles.icon}
            />
          </button>
        </div>
      </div>
    </header>
  );
};
