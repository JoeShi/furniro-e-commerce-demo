import { useState, useEffect, useRef } from 'react';
import type { ContactFormData, ContactFormErrors, ContactFormStatus } from '../../types';
import { useRateLimit } from '../../hooks/useRateLimit';
import { sanitizeName, sanitizeEmail, sanitizeSubject, sanitizeMessage } from '../../utils/sanitization';
import { isValidEmail, isValidName, isValidMessage, isValidSubject, containsMaliciousContent } from '../../utils/validation';
import { logger } from '../../utils/logger';
import styles from './ContactForm.module.css';

/**
 * ContactForm 组件
 * 
 * 用户提交联系消息的交互式表单，带验证功能和安全保护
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
  
  // Rate limiting: 3 submissions per minute
  const { isRateLimited, getTimeUntilReset } = useRateLimit(3, 60000);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Sanitize input based on field type
    let sanitizedValue = value;
    switch (name) {
      case 'name':
        sanitizedValue = sanitizeName(value);
        break;
      case 'email':
        sanitizedValue = sanitizeEmail(value);
        break;
      case 'subject':
        sanitizedValue = sanitizeSubject(value);
        break;
      case 'message':
        sanitizedValue = sanitizeMessage(value);
        break;
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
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
    } else if (!isValidName(data.name)) {
      newErrors.name = 'Please enter a valid name (2-100 characters, letters only)';
    }

    // 验证邮箱 - 使用增强的验证
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // 验证消息
    if (!data.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (!isValidMessage(data.message)) {
      newErrors.message = 'Please enter a valid message (10-5000 characters)';
    } else if (containsMaliciousContent(data.message)) {
      newErrors.message = 'Message contains invalid content';
      logger.security('Malicious content detected in form submission', { field: 'message' });
    }

    // 验证主题（可选）
    if (data.subject && !isValidSubject(data.subject)) {
      newErrors.message = 'Subject contains invalid content';
      logger.security('Invalid subject detected in form submission');
    }

    // 检查所有字段是否包含恶意内容
    if (containsMaliciousContent(data.name) || 
        containsMaliciousContent(data.subject)) {
      logger.security('Malicious content detected in form submission', { 
        fields: ['name', 'subject'].filter(field => 
          containsMaliciousContent(data[field as keyof ContactFormData])
        )
      });
      // 不透露具体哪个字段有问题
      newErrors.message = 'Form contains invalid content. Please review your input.';
    }

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 检查速率限制
    if (isRateLimited()) {
      const timeRemaining = Math.ceil(getTimeUntilReset() / 1000);
      setStatus({
        type: 'error',
        message: `Too many submissions. Please wait ${timeRemaining} seconds before trying again.`
      });
      logger.security('Rate limit exceeded for form submission');
      return;
    }

    // 验证表单
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // 表单验证通过，记录日志（仅开发环境）
    logger.debug('Form submitted successfully', {
      name: formData.name,
      email: formData.email,
      hasSubject: !!formData.subject,
      messageLength: formData.message.length
    });
    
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
