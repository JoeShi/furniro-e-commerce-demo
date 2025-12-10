/**
 * Rate limiting hook to prevent spam and abuse
 */

import { useRef, useCallback } from 'react';

/**
 * Hook to implement rate limiting for actions (e.g., form submissions)
 * @param limit - Maximum number of attempts allowed
 * @param windowMs - Time window in milliseconds
 * @returns Function to check if action is rate limited
 * 
 * @example
 * ```typescript
 * const isRateLimited = useRateLimit(3, 60000); // 3 attempts per minute
 * 
 * if (isRateLimited()) {
 *   // Show error message
 *   return;
 * }
 * // Proceed with action
 * ```
 */
export const useRateLimit = (limit: number, windowMs: number) => {
  const attempts = useRef<number[]>([]);
  
  const isRateLimited = useCallback(() => {
    const now = Date.now();
    
    // Remove attempts outside the time window
    attempts.current = attempts.current.filter(time => now - time < windowMs);
    
    // Check if limit exceeded
    if (attempts.current.length >= limit) {
      return true;
    }
    
    // Record this attempt
    attempts.current.push(now);
    return false;
  }, [limit, windowMs]);
  
  const getRemainingAttempts = useCallback(() => {
    const now = Date.now();
    attempts.current = attempts.current.filter(time => now - time < windowMs);
    return Math.max(0, limit - attempts.current.length);
  }, [limit, windowMs]);
  
  const getTimeUntilReset = useCallback(() => {
    if (attempts.current.length === 0) {
      return 0;
    }
    
    const now = Date.now();
    const oldestAttempt = Math.min(...attempts.current);
    const resetTime = oldestAttempt + windowMs;
    
    return Math.max(0, resetTime - now);
  }, [windowMs]);
  
  const reset = useCallback(() => {
    attempts.current = [];
  }, []);
  
  return {
    isRateLimited,
    getRemainingAttempts,
    getTimeUntilReset,
    reset
  };
};
