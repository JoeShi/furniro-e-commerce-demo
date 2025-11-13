import type { PageBannerProps } from '../../types';
import styles from './PageBanner.module.css';

/**
 * PageBanner 组件
 * 
 * 显示页面标题和面包屑导航
 */
export const PageBanner = ({ title, breadcrumbs, backgroundImage, logo }: PageBannerProps) => {
  const arrowIcon = 'http://localhost:3845/assets/1bde1e1f412ee72352b1e4132e8fa497d97fc22f.svg';

  return (
    <div className={styles.pageBanner}>
      {/* 背景图片层 */}
      <div className={styles.background}>
        <img src={backgroundImage} alt="" className={styles.backgroundImage} />
      </div>

      {/* 内容层 */}
      <div className={styles.content}>
        {logo && (
          <img src={logo} alt="" className={styles.logo} />
        )}
        <h1 className={styles.title}>{title}</h1>
        
        {/* 面包屑导航 */}
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className={styles.breadcrumbItem}>
              {crumb.path ? (
                <a href={crumb.path} className={styles.breadcrumbLink}>
                  {crumb.label}
                </a>
              ) : (
                <span className={styles.breadcrumbCurrent}>{crumb.label}</span>
              )}
              {index < breadcrumbs.length - 1 && (
                <img src={arrowIcon} alt="" className={styles.arrow} />
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
};
