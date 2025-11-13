import { CONTACT_INFO } from '../../constants/contact';
import styles from './ContactInfo.module.css';

/**
 * ContactInfo 组件
 * 
 * 显示企业联系信息，包括地址、电话和工作时间
 */
export const ContactInfo = () => {
  return (
    <div className={styles.contactInfo}>
      {/* 地址部分 */}
      <div className={styles.section}>
        <div className={styles.iconWrapper}>
          <img src={CONTACT_INFO.address.icon} alt="" className={styles.icon} />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{CONTACT_INFO.address.title}</h3>
          <p className={styles.text}>
            {CONTACT_INFO.address.content}
          </p>
        </div>
      </div>

      {/* 电话部分 */}
      <div className={styles.section}>
        <div className={styles.iconWrapper}>
          <img src={CONTACT_INFO.phone.icon} alt="" className={styles.icon} />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{CONTACT_INFO.phone.title}</h3>
          <p className={styles.text}>
            Mobile: {CONTACT_INFO.phone.mobile}
            <br />
            Hotline: {CONTACT_INFO.phone.hotline}
          </p>
        </div>
      </div>

      {/* 工作时间部分 */}
      <div className={styles.section}>
        <div className={styles.iconWrapper}>
          <img src={CONTACT_INFO.workingTime.icon} alt="" className={styles.icon} />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{CONTACT_INFO.workingTime.title}</h3>
          <p className={styles.text}>
            {CONTACT_INFO.workingTime.weekday}
            <br />
            {CONTACT_INFO.workingTime.weekend}
          </p>
        </div>
      </div>
    </div>
  );
};
