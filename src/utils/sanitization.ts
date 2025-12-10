/**
 * Input sanitization utilities to prevent XSS and injection attacks
 */

/**
 * Sanitize general text input by removing potentially dangerous characters
 * @param input - Raw user input string
 * @param maxLength - Maximum allowed length (default: 1000)
 * @returns Sanitized string
 */
export const sanitizeInput = (input: string, maxLength: number = 1000): string => {
  if (typeof input !== 'string') {
    return '';
  }
  
  return input
    .trim()
    // Remove null bytes
    .replace(/\0/g, '')
    // Remove control characters except newlines and tabs
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    // Remove angle brackets to prevent HTML injection
    .replace(/[<>]/g, '')
    // Limit length
    .slice(0, maxLength);
};

/**
 * Sanitize email address
 * @param email - Raw email input
 * @returns Sanitized email address
 */
export const sanitizeEmail = (email: string): string => {
  if (typeof email !== 'string') {
    return '';
  }
  
  return email
    .trim()
    .toLowerCase()
    // Remove any characters that aren't valid in email addresses
    .replace(/[^a-z0-9.!#$%&'*+/=?^_`{|}~@-]/gi, '')
    // Limit to maximum email length per RFC 5321
    .slice(0, 254);
};

/**
 * Sanitize name fields (allows letters, spaces, hyphens, apostrophes)
 * @param name - Raw name input
 * @param maxLength - Maximum allowed length (default: 100)
 * @returns Sanitized name
 */
export const sanitizeName = (name: string, maxLength: number = 100): string => {
  if (typeof name !== 'string') {
    return '';
  }
  
  return name
    .trim()
    // Only allow letters, spaces, hyphens, apostrophes, and common diacritics
    .replace(/[^a-zA-ZÀ-ÿ\s'-]/g, '')
    // Remove multiple consecutive spaces
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
};

/**
 * Sanitize subject line (more permissive than name but still safe)
 * @param subject - Raw subject input
 * @param maxLength - Maximum allowed length (default: 200)
 * @returns Sanitized subject
 */
export const sanitizeSubject = (subject: string, maxLength: number = 200): string => {
  if (typeof subject !== 'string') {
    return '';
  }
  
  return subject
    .trim()
    // Remove control characters and angle brackets
    .replace(/[\x00-\x1F\x7F<>]/g, '')
    // Remove multiple consecutive spaces
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
};

/**
 * Sanitize message/textarea content
 * @param message - Raw message input
 * @param maxLength - Maximum allowed length (default: 5000)
 * @returns Sanitized message
 */
export const sanitizeMessage = (message: string, maxLength: number = 5000): string => {
  if (typeof message !== 'string') {
    return '';
  }
  
  return message
    .trim()
    // Remove null bytes and other dangerous characters
    .replace(/\0/g, '')
    .replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '')
    // Remove angle brackets
    .replace(/[<>]/g, '')
    .slice(0, maxLength);
};

/**
 * Validate and sanitize URL
 * @param url - Raw URL input
 * @returns Sanitized URL or empty string if invalid
 */
export const sanitizeUrl = (url: string): string => {
  if (typeof url !== 'string') {
    return '';
  }
  
  const trimmed = url.trim();
  
  // Only allow http, https, and mailto protocols
  if (!trimmed.match(/^(https?:\/\/|mailto:)/i)) {
    return '';
  }
  
  try {
    const urlObj = new URL(trimmed);
    // Prevent javascript: and data: URLs
    if (!['http:', 'https:', 'mailto:'].includes(urlObj.protocol)) {
      return '';
    }
    return urlObj.href;
  } catch {
    return '';
  }
};

/**
 * Escape HTML entities to prevent XSS
 * Note: React does this by default, but this is useful for non-React contexts
 * @param text - Text to escape
 * @returns HTML-escaped text
 */
export const escapeHtml = (text: string): string => {
  if (typeof text !== 'string') {
    return '';
  }
  
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;',
    '/': '&#x2F;',
  };
  
  return text.replace(/[&<>"'/]/g, (char) => map[char] || char);
};
