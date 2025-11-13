import { ContactInfo } from '../ContactInfo';
import { ContactForm } from '../ContactForm';
import styles from './ContactContent.module.css';

/**
 * ContactContent 组件
 * 
 * 容器组件，管理联系信息和表单的布局
 */
export const ContactContent = () => {
  return (
    <div className={styles.contactContent}>
      <div className={styles.container}>
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
};
