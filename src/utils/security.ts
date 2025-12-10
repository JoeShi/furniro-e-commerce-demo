/**
 * Security utilities for the application
 */

/**
 * Enforce HTTPS connections in production
 * Redirects HTTP traffic to HTTPS, except for localhost
 */
export const enforceHTTPS = (): void => {
  if (typeof window !== 'undefined' && 
      window.location.protocol === 'http:' && 
      window.location.hostname !== 'localhost' &&
      !window.location.hostname.startsWith('127.') &&
      !window.location.hostname.endsWith('.local')) {
    console.warn('Redirecting to HTTPS for security');
    window.location.href = window.location.href.replace('http:', 'https:');
  }
};

/**
 * Check if the application is running in a secure context
 * @returns true if running over HTTPS or on localhost
 */
export const isSecureContext = (): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }
  
  return window.isSecureContext || 
         window.location.protocol === 'https:' ||
         window.location.hostname === 'localhost' ||
         window.location.hostname.startsWith('127.');
};

/**
 * Log security warning if not in secure context
 */
export const checkSecurityContext = (): void => {
  if (!isSecureContext() && import.meta.env.PROD) {
    console.error('WARNING: Application is not running in a secure context (HTTPS). This is a security risk.');
  }
};
