import { Header } from '../components/Header/Header';
import { PageBanner } from '../components/PageBanner/PageBanner';
import { ContactContent } from '../components/ContactContent';
import { FeatureSection } from '../components/FeatureSection/FeatureSection';
import Footer from '../components/Footer/Footer';
import styles from './ContactPage.module.css';

/**
 * ContactPage 组件
 * 
 * 联系页面，提供联系表单和企业联系信息
 */
export const ContactPage = () => {
  return (
    <div className={styles.contactPage}>
      <Header />
      
      <PageBanner
        title="Contact"
        breadcrumbs={[
          { label: 'Home', path: '#home' },
          { label: 'Contact' }
        ]}
        backgroundImage="http://localhost:3845/assets/1461f3d6ff74c027a1888544144abe4be6e02cbf.png"
        logo="http://localhost:3845/assets/2727769ba74736d502746301ed573ed8940fc322.png"
      />

      <main className={styles.main}>
        <div className={styles.titleSection}>
          <h2 className={styles.mainTitle}>Get In Touch With Us</h2>
          <p className={styles.subtitle}>
            For More Information About Our Product & Services. Please Feel Free To Drop Us
            An Email. Our Staff Always Be There To Help You Out. Do Not Hesitate!
          </p>
        </div>

        <ContactContent />
      </main>

      <FeatureSection />
      <Footer />
    </div>
  );
};
