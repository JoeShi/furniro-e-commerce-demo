/**
 * Enhanced validation utilities for user input
 */

/**
 * RFC 5322 compliant email validation regex
 * More robust than simple patterns
 */
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/**
 * Validate email address format
 * @param email - Email address to validate
 * @returns true if valid, false otherwise
 */
export const isValidEmail = (email: string): boolean => {
  if (!email || typeof email !== 'string') {
    return false;
  }
  
  const trimmed = email.trim();
  
  // Check length constraints per RFC 5321
  if (trimmed.length === 0 || trimmed.length > 254) {
    return false;
  }
  
  // Check format
  if (!EMAIL_REGEX.test(trimmed)) {
    return false;
  }
  
  // Additional checks
  const [localPart, domain] = trimmed.split('@');
  
  // Local part (before @) should not exceed 64 characters
  if (!localPart || localPart.length > 64) {
    return false;
  }
  
  // Domain should not exceed 255 characters
  if (!domain || domain.length > 255) {
    return false;
  }
  
  // Domain should have at least one dot
  if (!domain.includes('.')) {
    return false;
  }
  
  // Each label in domain should not exceed 63 characters
  const domainLabels = domain.split('.');
  if (domainLabels.some(label => label.length === 0 || label.length > 63)) {
    return false;
  }
  
  return true;
};

/**
 * Validate name (requires at least 2 characters, only letters, spaces, hyphens)
 * @param name - Name to validate
 * @param minLength - Minimum length (default: 2)
 * @param maxLength - Maximum length (default: 100)
 * @returns true if valid, false otherwise
 */
export const isValidName = (name: string, minLength: number = 2, maxLength: number = 100): boolean => {
  if (!name || typeof name !== 'string') {
    return false;
  }
  
  const trimmed = name.trim();
  
  if (trimmed.length < minLength || trimmed.length > maxLength) {
    return false;
  }
  
  // Only allow letters (including Unicode), spaces, hyphens, and apostrophes
  const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
  if (!nameRegex.test(trimmed)) {
    return false;
  }
  
  // Shouldn't start or end with space, hyphen, or apostrophe
  if (/^[\s'-]|[\s'-]$/.test(trimmed)) {
    return false;
  }
  
  return true;
};

/**
 * Validate message content
 * @param message - Message to validate
 * @param minLength - Minimum length (default: 10)
 * @param maxLength - Maximum length (default: 5000)
 * @returns true if valid, false otherwise
 */
export const isValidMessage = (message: string, minLength: number = 10, maxLength: number = 5000): boolean => {
  if (!message || typeof message !== 'string') {
    return false;
  }
  
  const trimmed = message.trim();
  
  if (trimmed.length < minLength || trimmed.length > maxLength) {
    return false;
  }
  
  // Check for suspicious patterns that might indicate injection attempts
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+\s*=/i, // Event handlers like onclick=
    /<iframe/i,
    /<object/i,
    /<embed/i,
  ];
  
  if (suspiciousPatterns.some(pattern => pattern.test(message))) {
    return false;
  }
  
  return true;
};

/**
 * Validate subject line
 * @param subject - Subject to validate
 * @param maxLength - Maximum length (default: 200)
 * @returns true if valid, false otherwise
 */
export const isValidSubject = (subject: string, maxLength: number = 200): boolean => {
  if (!subject || typeof subject !== 'string') {
    return true; // Subject is optional
  }
  
  const trimmed = subject.trim();
  
  if (trimmed.length === 0) {
    return true; // Empty is okay for optional field
  }
  
  if (trimmed.length > maxLength) {
    return false;
  }
  
  // Check for suspicious patterns
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /<iframe/i,
  ];
  
  if (suspiciousPatterns.some(pattern => pattern.test(subject))) {
    return false;
  }
  
  return true;
};

/**
 * Check if string contains potentially malicious content
 * @param input - Input string to check
 * @returns true if potentially malicious, false otherwise
 */
export const containsMaliciousContent = (input: string): boolean => {
  if (!input || typeof input !== 'string') {
    return false;
  }
  
  const maliciousPatterns = [
    /<script[\s\S]*?<\/script>/gi,
    /javascript:/gi,
    /on\w+\s*=/gi,
    /<iframe/gi,
    /<object/gi,
    /<embed/gi,
    /eval\s*\(/gi,
    /expression\s*\(/gi,
    /vbscript:/gi,
    /data:text\/html/gi,
  ];
  
  return maliciousPatterns.some(pattern => pattern.test(input));
};
