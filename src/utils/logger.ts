/**
 * Logging utility with environment-aware behavior
 * Prevents sensitive data logging in production
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  data?: unknown;
  timestamp: string;
}

/**
 * Logger that only logs in development mode
 */
class Logger {
  private isDevelopment: boolean;
  
  constructor() {
    this.isDevelopment = import.meta.env.DEV;
  }
  
  /**
   * Log debug information (development only)
   */
  debug(message: string, data?: unknown): void {
    if (this.isDevelopment) {
      console.log(`[DEBUG] ${message}`, data !== undefined ? data : '');
    }
  }
  
  /**
   * Log informational messages (development only)
   */
  info(message: string, data?: unknown): void {
    if (this.isDevelopment) {
      console.info(`[INFO] ${message}`, data !== undefined ? data : '');
    }
  }
  
  /**
   * Log warnings (all environments)
   */
  warn(message: string, data?: unknown): void {
    console.warn(`[WARN] ${message}`, data !== undefined ? data : '');
    this.logToService('warn', message, data);
  }
  
  /**
   * Log errors (all environments)
   */
  error(message: string, error?: unknown): void {
    console.error(`[ERROR] ${message}`, error || '');
    this.logToService('error', message, error);
  }
  
  /**
   * Log security-related events
   */
  security(message: string, data?: unknown): void {
    const securityMessage = `[SECURITY] ${message}`;
    console.warn(securityMessage, data !== undefined ? data : '');
    this.logToService('warn', securityMessage, data);
  }
  
  /**
   * Send logs to external logging service (production)
   * This is a placeholder - implement with your logging service
   */
  private logToService(level: LogLevel, message: string, data?: unknown): void {
    if (!this.isDevelopment) {
      // In production, send to logging service (e.g., Sentry, LogRocket, etc.)
      const logEntry: LogEntry = {
        level,
        message,
        data: this.sanitizeData(data),
        timestamp: new Date().toISOString()
      };
      
      // TODO: Implement actual logging service integration
      // Example: sendToLoggingService(logEntry);
      
      // For now, just store in sessionStorage for debugging
      try {
        const logs = JSON.parse(sessionStorage.getItem('app_logs') || '[]');
        logs.push(logEntry);
        // Keep only last 100 logs
        if (logs.length > 100) {
          logs.shift();
        }
        sessionStorage.setItem('app_logs', JSON.stringify(logs));
      } catch {
        // Ignore storage errors
      }
    }
  }
  
  /**
   * Sanitize data before logging to remove sensitive information
   */
  private sanitizeData(data: unknown): unknown {
    if (!data) {
      return data;
    }
    
    // Convert to string for pattern matching
    const dataStr = JSON.stringify(data);
    
    // Check for sensitive patterns
    const sensitivePatterns = [
      /password/i,
      /token/i,
      /api[_-]?key/i,
      /secret/i,
      /credit[_-]?card/i,
      /ssn/i,
    ];
    
    if (sensitivePatterns.some(pattern => pattern.test(dataStr))) {
      return '[REDACTED - Contains sensitive data]';
    }
    
    return data;
  }
}

// Export singleton instance
export const logger = new Logger();
