import { useState, useEffect, useRef } from 'react';
import type { ContactFormData, ContactFormErrors, ContactFormStatus } from '../../types';
import styles from './ContactForm.module.css';

/**
 * ContactForm 组件
 * 
 * 用户提交联系消息的交互式表单，带验证功能
 */
export const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>({
    type: null,
    message: ''
  });

  const timeoutRef = useRef<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // 清除该字段的错误
    if (errors[name as keyof ContactFormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const validateForm = (data: ContactFormData): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};

    // 验证姓名
    if (!data.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // 验证邮箱
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // 验证消息
    if (!data.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (data.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    // 主题字段是可选的，不需要验证

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 验证表单
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // 表单验证通过，显示成功消息
    console.log('Form submitted:', formData);
    
    setStatus({
      type: 'success',
      message: "Thank you for contacting us! We'll get back to you soon."
    });

    // 清除表单
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    // 5秒后自动隐藏成功消息
    timeoutRef.current = window.setTimeout(() => {
      setStatus({ type: null, message: '' });
    }, 5000);
  };

  const handleCloseSuccess = () => {
    setStatus({ type: null, message: '' });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // 清理超时
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className={styles.contactForm}>
      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {/* 成功消息 */}
        {status.type === 'success' && (
          <div className={styles.successMessage} role="alert" aria-live="polite">
            <span>{status.message}</span>
            <button
              type="button"
              onClick={handleCloseSuccess}
              className={styles.closeButton}
              aria-label="Close success message"
            >
              ×
            </button>
          </div>
        )}

        {/* 姓名字段 */}
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Your name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Abc"
            className={`${styles.input} ${errors.name ? styles.error : ''}`}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className={styles.errorMessage} role="alert">
              {errors.name}
            </span>
          )}
        </div>

        {/* 邮箱字段 */}
        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Abc@def.com"
            className={`${styles.input} ${errors.email ? styles.error : ''}`}
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className={styles.errorMessage} role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* 主题字段 */}
        <div className={styles.formGroup}>
          <label htmlFor="subject" className={styles.label}>
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="This is an optional"
            className={styles.input}
            aria-required="false"
          />
        </div>

        {/* 消息字段 */}
        <div className={styles.formGroup}>
          <label htmlFor="message" className={styles.label}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Hi! i'd like to ask about"
            rows={5}
            className={`${styles.textarea} ${errors.message ? styles.error : ''}`}
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <span id="message-error" className={styles.errorMessage} role="alert">
              {errors.message}
            </span>
          )}
        </div>

        {/* 提交按钮 */}
        <button type="submit" className={styles.submitButton}>
          Submit
        </button>
      </form>
    </div>
  );
};
