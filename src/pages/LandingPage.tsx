/**
 * LandingPage 组件
 * 
 * Furniro 电商平台的主着陆页，整合所有子组件
 * 按照设计要求的顺序排列：Header、Hero、BrowseRange、Products、Inspiration、ShareSetup、Footer
 */

import { Header } from '../components/Header/Header';
import { Hero } from '../components/Hero/Hero';
import { BrowseRange } from '../components/BrowseRange';
import { Products } from '../components/Products';
import { Inspiration } from '../components/Inspiration';
import { ShareSetup } from '../components/ShareSetup';
import Footer from '../components/Footer';
import styles from './LandingPage.module.css';

/**
 * LandingPage 主页面组件
 * 
 * @returns {JSX.Element} 完整的着陆页
 */
export function LandingPage() {
  return (
    <div className={styles.landingPage}>
      <Header />
      <main className={styles.mainContent}>
        <Hero />
        <BrowseRange />
        <Products />
        <Inspiration />
        <ShareSetup />
      </main>
      <Footer />
    </div>
  );
}

export default LandingPage;
