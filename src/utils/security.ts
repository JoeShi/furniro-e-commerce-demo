/**
 * 安全工具函数
 * Security Utility Functions
 * 
 * 提供 XSS 防护和输入清理功能
 * Provides XSS protection and input sanitization
 */

/**
 * HTML 实体编码映射
 * HTML entity encoding map for dangerous characters
 */
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
};

/**
 * 对字符串进行 HTML 实体编码以防止 XSS 攻击
 * Encodes HTML entities to prevent XSS attacks
 * 
 * 这个函数会转义所有潜在危险的 HTML 字符，包括:
 * - & (和符号) -> &amp;
 * - < (小于号) -> &lt;
 * - > (大于号) -> &gt;
 * - " (双引号) -> &quot;
 * - ' (单引号) -> &#x27;
 * - / (斜杠) -> &#x2F;
 * 
 * @param str - 需要编码的原始字符串
 * @returns 编码后的安全字符串
 * 
 * @example
 * ```typescript
 * const userInput = '<script>alert("XSS")</script>';
 * const safe = escapeHtml(userInput);
 * // 返回: '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;'
 * ```
 */
export function escapeHtml(str: string): string {
  if (!str) return '';
  return str.replace(/[&<>"'/]/g, (char) => HTML_ENTITIES[char] || char);
}

/**
 * 清理和验证用户输入
 * Sanitizes and validates user input
 * 
 * 执行以下安全措施:
 * 1. 移除前后空白字符
 * 2. 对 HTML 特殊字符进行编码
 * 3. 限制输入长度以防止 DoS 攻击
 * 4. 移除零宽字符和其他不可见字符
 * 
 * @param input - 原始用户输入
 * @param maxLength - 允许的最大字符长度（默认 10000）
 * @returns 清理后的安全字符串
 * 
 * @example
 * ```typescript
 * const userInput = '  <b>Hello</b>  ';
 * const sanitized = sanitizeInput(userInput);
 * // 返回: '&lt;b&gt;Hello&lt;&#x2F;b&gt;'
 * ```
 */
export function sanitizeInput(input: string, maxLength: number = 10000): string {
  if (!input) return '';
  
  // 1. 移除前后空白
  let sanitized = input.trim();
  
  // 2. 限制长度以防止 DoS 攻击
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }
  
  // 3. 移除零宽字符和其他不可见的 Unicode 控制字符
  // Remove zero-width characters and invisible Unicode control characters
  sanitized = sanitized.replace(/[\u200B-\u200D\uFEFF\u0000-\u001F\u007F-\u009F]/g, '');
  
  // 4. 对 HTML 特殊字符进行编码
  sanitized = escapeHtml(sanitized);
  
  return sanitized;
}

/**
 * 验证和清理邮箱地址
 * Validates and sanitizes email addresses
 * 
 * 执行严格的邮箱格式验证，防止注入攻击
 * 
 * @param email - 需要验证的邮箱地址
 * @returns 清理后的邮箱地址，如果无效则返回空字符串
 * 
 * @example
 * ```typescript
 * const email = 'user@example.com';
 * const sanitized = sanitizeEmail(email);
 * // 返回: 'user@example.com'
 * 
 * const malicious = '<script>@evil.com';
 * const sanitized2 = sanitizeEmail(malicious);
 * // 返回: '' (无效邮箱)
 * ```
 */
export function sanitizeEmail(email: string): string {
  if (!email) return '';
  
  const trimmed = email.trim().toLowerCase();
  
  // 严格的邮箱验证正则表达式
  // RFC 5322 simplified email validation
  const emailRegex = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
  
  if (!emailRegex.test(trimmed)) {
    return '';
  }
  
  // 额外安全检查：确保没有危险字符
  if (/<|>|"|'|;|\(|\)/.test(trimmed)) {
    return '';
  }
  
  return trimmed;
}

/**
 * 清理表单数据对象中的所有字段
 * Sanitizes all fields in a form data object
 * 
 * 对表单对象中的每个字段应用适当的清理函数
 * 
 * @param formData - 包含表单字段的对象
 * @returns 清理后的表单数据对象
 * 
 * @example
 * ```typescript
 * const formData = {
 *   name: '<script>alert("xss")</script>',
 *   email: 'USER@EXAMPLE.COM',
 *   message: '  Hello World  '
 * };
 * const sanitized = sanitizeFormData(formData);
 * // 返回: {
 * //   name: '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;',
 * //   email: 'user@example.com',
 * //   message: 'Hello World'
 * // }
 * ```
 */
export function sanitizeFormData<T extends Record<string, any>>(formData: T): T {
  const sanitized = { ...formData };
  
  for (const key in sanitized) {
    if (typeof sanitized[key] === 'string') {
      // 对邮箱字段使用专门的邮箱清理函数
      if (key === 'email') {
        sanitized[key] = sanitizeEmail(sanitized[key]) as any;
      } else {
        // 对其他字段使用通用输入清理函数
        sanitized[key] = sanitizeInput(sanitized[key]) as any;
      }
    }
  }
  
  return sanitized;
}
