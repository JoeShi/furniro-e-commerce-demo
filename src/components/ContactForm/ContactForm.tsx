import { useState, useEffect, useRef } from 'react';
import type { ContactFormData, ContactFormErrors, ContactFormStatus } from '../../types';
import { sanitizeFormData } from '../../utils/security';
import styles from './ContactForm.module.css';

/**
 * ContactForm 组件
 * 
 * 用户提交联系消息的交互式表单，带验证和安全防护功能
 * Interactive form with validation and security protection
 * 
 * 安全特性 (Security Features):
 * - XSS 防护：所有用户输入经过 HTML 实体编码
 * - 输入清理：移除零宽字符和控制字符
 * - 邮箱验证：严格的邮箱格式验证
 * - 长度限制：防止 DoS 攻击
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

    // 验证姓名 (Name validation)
    if (!data.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (data.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (data.name.trim().length > 100) {
      // 安全措施：限制姓名长度，防止 DoS 攻击
      newErrors.name = 'Name must not exceed 100 characters';
    }

    // 验证邮箱 (Email validation)
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (data.email.length > 254) {
      // RFC 5321: 邮箱地址最大长度
      newErrors.email = 'Email address is too long';
    }

    // 验证消息 (Message validation)
    if (!data.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (data.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    } else if (data.message.trim().length > 5000) {
      // 安全措施：限制消息长度，防止 DoS 攻击
      newErrors.message = 'Message must not exceed 5000 characters';
    }

    // 验证主题（可选字段）(Subject validation - optional)
    if (data.subject && data.subject.trim().length > 200) {
      // 安全措施：限制主题长度
      newErrors.message = 'Subject must not exceed 200 characters';
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 安全措施 1：清理和验证用户输入，防止 XSS 攻击
    // Security Measure 1: Sanitize user input to prevent XSS attacks
    const sanitizedData = sanitizeFormData(formData);

    // 验证表单 (Validate form)
    const validationErrors = validateForm(sanitizedData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // 安全措施 2：移除敏感信息日志记录
    // Security Measure 2: Remove console.log that exposes sensitive user data
    // 在生产环境中，表单数据应该通过安全的 HTTPS API 发送到后端
    // In production, form data should be sent to backend via secure HTTPS API
    
    // 表单验证通过，显示成功消息
    // Form validation passed, show success message
    setStatus({
      type: 'success',
      message: "Thank you for contacting us! We'll get back to you soon."
    });

    // 清除表单 (Clear form)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    // 5秒后自动隐藏成功消息
    // Auto-hide success message after 5 seconds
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
