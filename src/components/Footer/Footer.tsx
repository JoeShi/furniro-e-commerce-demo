import { useState } from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !validateEmail(value)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    
    // Handle subscription logic here
    console.log('Subscribing email:', email);
    setEmail('');
    setEmailError('');
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          {/* Brand Information Column */}
          <div className={styles.column}>
            <h3 className={styles.brandName}>Funiro.</h3>
            <address className={styles.address}>
              400 University Drive Suite 200 Coral Gables,
              <br />
              FL 33134 USA
            </address>
          </div>

          {/* Links Column */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Links</h4>
            <nav className={styles.linkList}>
              <a href="#home" className={styles.link}>Home</a>
              <a href="#shop" className={styles.link}>Shop</a>
              <a href="#about" className={styles.link}>About</a>
              <a href="#contact" className={styles.link}>Contact</a>
            </nav>
          </div>

          {/* Help Column */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Help</h4>
            <nav className={styles.linkList}>
              <a href="/payment-options" className={styles.link}>Payment Options</a>
              <a href="/returns" className={styles.link}>Returns</a>
              <a href="/privacy-policies" className={styles.link}>Privacy Policies</a>
            </nav>
          </div>

          {/* Newsletter Column */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Newsletter</h4>
            <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
              <div className={styles.inputWrapper}>
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter Your Email Address"
                  className={styles.emailInput}
                  aria-label="Email address"
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? 'email-error' : undefined}
                />
                <button 
                  type="submit" 
                  className={styles.subscribeButton}
                  disabled={!email || !!emailError}
                >
                  SUBSCRIBE
                </button>
              </div>
              {emailError && (
                <span id="email-error" className={styles.error} role="alert">
                  {emailError}
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>2023 furino. All rights reverved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
