# Security Best Practices - Furniro E-Commerce Platform

**Last Updated:** December 10, 2024  
**Version:** 1.0

---

## Table of Contents

1. [Introduction](#introduction)
2. [Security Architecture](#security-architecture)
3. [Input Validation & Sanitization](#input-validation--sanitization)
4. [Authentication & Authorization](#authentication--authorization)
5. [Data Protection](#data-protection)
6. [Frontend Security](#frontend-security)
7. [Dependency Management](#dependency-management)
8. [Development Guidelines](#development-guidelines)
9. [Deployment Security](#deployment-security)
10. [Incident Response](#incident-response)

---

## Introduction

This document outlines security best practices for the Furniro e-commerce platform. All developers, contributors, and maintainers must follow these guidelines to ensure the security and integrity of the application.

### Security Principles

1. **Defense in Depth**: Multiple layers of security controls
2. **Least Privilege**: Minimal permissions necessary
3. **Secure by Default**: Security measures enabled by default
4. **Fail Securely**: Graceful failure without exposing sensitive information
5. **Privacy by Design**: User privacy considered from the start

---

## Security Architecture

### Current Security Measures

#### Content Security Policy (CSP)
The application implements a strict Content Security Policy to prevent XSS attacks:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com; 
               img-src 'self' data: http://localhost:3845; 
               connect-src 'self'; 
               base-uri 'self'; 
               form-action 'self';">
```

**Production Note**: Remove `http://localhost:3845` from `img-src` before deployment.

#### Security Headers
All responses include security headers:
- `X-Frame-Options: DENY` - Prevents clickjacking
- `X-Content-Type-Options: nosniff` - Prevents MIME-type sniffing
- `X-XSS-Protection: 1; mode=block` - Enables browser XSS filter
- `Referrer-Policy: strict-origin-when-cross-origin` - Controls referrer information

#### HTTPS Enforcement
The application automatically redirects HTTP traffic to HTTPS in production (excluding localhost).

```typescript
// src/utils/security.ts
import { enforceHTTPS } from './utils/security';
enforceHTTPS();
```

---

## Input Validation & Sanitization

### Validation Utilities

All user input must be validated and sanitized using the provided utilities:

#### Email Validation

```typescript
import { isValidEmail, sanitizeEmail } from '../utils/validation';
import { sanitizeEmail } from '../utils/sanitization';

// Validate
if (!isValidEmail(email)) {
  // Show error
}

// Sanitize
const clean = sanitizeEmail(rawEmail);
```

**Email Requirements:**
- RFC 5322 compliant format
- Maximum 254 characters total
- Local part (before @) max 64 characters
- Domain part max 255 characters
- Must contain valid TLD

#### Name Validation

```typescript
import { isValidName } from '../utils/validation';
import { sanitizeName } from '../utils/sanitization';

// Only allows letters, spaces, hyphens, apostrophes
const cleanName = sanitizeName(rawName);
if (!isValidName(cleanName)) {
  // Show error
}
```

**Name Requirements:**
- 2-100 characters
- Letters only (including Unicode diacritics)
- Spaces, hyphens, apostrophes allowed
- No leading/trailing special characters

#### Message Validation

```typescript
import { isValidMessage, containsMaliciousContent } from '../utils/validation';
import { sanitizeMessage } from '../utils/sanitization';

const cleanMessage = sanitizeMessage(rawMessage);
if (!isValidMessage(cleanMessage) || containsMaliciousContent(cleanMessage)) {
  // Show error and log security event
  logger.security('Malicious content detected');
}
```

**Message Requirements:**
- 10-5000 characters
- No HTML tags or script content
- No suspicious patterns (XSS attempts)

### Sanitization Functions

| Function | Purpose | Max Length |
|----------|---------|------------|
| `sanitizeInput()` | General text input | 1000 |
| `sanitizeEmail()` | Email addresses | 254 |
| `sanitizeName()` | Name fields | 100 |
| `sanitizeSubject()` | Subject lines | 200 |
| `sanitizeMessage()` | Text messages | 5000 |
| `sanitizeUrl()` | URL validation | N/A |
| `escapeHtml()` | HTML escaping | N/A |

### Malicious Pattern Detection

The system automatically detects and blocks:
- `<script>` tags
- `javascript:` URLs
- Event handlers (`onclick=`, etc.)
- `<iframe>`, `<object>`, `<embed>` tags
- `eval()` and `expression()` calls
- `vbscript:` URLs
- `data:text/html` URIs

---

## Authentication & Authorization

### Future Implementation

When adding authentication, follow these guidelines:

#### Password Requirements
- Minimum 12 characters
- Must include uppercase, lowercase, numbers, special characters
- Check against common password lists
- Use bcrypt or Argon2 for hashing
- Never store plain text passwords

#### Session Management
- Use secure, httpOnly cookies
- Implement CSRF tokens
- Set appropriate session timeouts
- Regenerate session ID on login
- Clear session on logout

#### Multi-Factor Authentication (MFA)
- Implement TOTP-based 2FA
- Provide backup codes
- Support security keys (WebAuthn)

#### Example Implementation

```typescript
// Do NOT implement yet - placeholder for future
interface AuthConfig {
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
  maxLoginAttempts: 5,
  lockoutDuration: 15 * 60 * 1000, // 15 minutes
  requireMFA: true,
  passwordMinLength: 12
}
```

---

## Data Protection

### Sensitive Data Handling

**Never commit sensitive data to version control:**
- API keys
- Passwords
- Private keys
- Certificates
- Database credentials
- Third-party tokens

**Use environment variables:**

```bash
# .env (never commit this file!)
VITE_API_URL=https://api.example.com
VITE_PUBLIC_KEY=your_public_key_here
```

```typescript
// Access in code
const apiUrl = import.meta.env.VITE_API_URL;
```

### Data Storage

**LocalStorage & SessionStorage:**
- Avoid storing sensitive data
- Never store passwords or tokens
- Encrypt data if absolutely necessary
- Clear on logout

**Example:**

```typescript
// DON'T DO THIS
localStorage.setItem('password', userPassword); // ❌

// DO THIS
sessionStorage.setItem('userId', sanitizedUserId); // ✅
```

### Data Transmission

- Always use HTTPS in production
- Never send sensitive data in URL parameters
- Use POST requests for sensitive operations
- Implement request signing when needed

---

## Frontend Security

### XSS Prevention

React provides built-in XSS protection through automatic escaping. However:

**Never use:**
```typescript
// ❌ DANGEROUS
<div dangerouslySetInnerHTML={{__html: userInput}} />
```

**Always sanitize:**
```typescript
// ✅ SAFE
import { escapeHtml } from '../utils/sanitization';
const safe = escapeHtml(userInput);
```

### CSRF Prevention

When backend is implemented:
- Use CSRF tokens for state-changing operations
- Validate Origin/Referer headers
- Implement SameSite cookie attribute

```typescript
// Example CSRF token implementation
const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;

fetch('/api/endpoint', {
  method: 'POST',
  headers: {
    'X-CSRF-Token': csrfToken,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
});
```

### Rate Limiting

Use the provided rate limiting hook for user actions:

```typescript
import { useRateLimit } from '../hooks/useRateLimit';

const MyComponent = () => {
  // 3 attempts per 60 seconds
  const { isRateLimited, getTimeUntilReset } = useRateLimit(3, 60000);
  
  const handleAction = () => {
    if (isRateLimited()) {
      const seconds = Math.ceil(getTimeUntilReset() / 1000);
      alert(`Please wait ${seconds} seconds`);
      return;
    }
    // Proceed with action
  };
};
```

**Rate Limit Guidelines:**
- Form submissions: 3 per minute
- API calls: 60 per minute
- Login attempts: 5 per 15 minutes
- Password reset: 3 per hour

### Secure Logging

Use the provided logger utility:

```typescript
import { logger } from '../utils/logger';

// Development only
logger.debug('User action', { userId: '123' });

// Production-safe
logger.error('Operation failed', error);
logger.security('Suspicious activity detected', { ip, timestamp });
```

**Logging Rules:**
- Never log passwords or tokens
- Never log PII in production
- Sanitize user input before logging
- Use appropriate log levels

---

## Dependency Management

### Regular Audits

Run security audits regularly:

```bash
# Check for vulnerabilities
npm audit

# Fix automatically fixable issues
npm audit fix

# Review and fix manually
npm audit fix --force  # Use with caution
```

### Update Strategy

1. **Patch Updates**: Apply immediately (0.0.X)
2. **Minor Updates**: Apply weekly (0.X.0)
3. **Major Updates**: Review and test (X.0.0)

### Dependency Review

Before adding new dependencies:
- Check npm weekly downloads
- Review security advisories
- Check last update date
- Review license compatibility
- Assess maintenance activity

### Lock Files

**Always commit `package-lock.json`:**
- Ensures consistent dependency versions
- Prevents supply chain attacks
- Enables reproducible builds

```bash
# Verify integrity
npm ci  # Use in CI/CD instead of npm install
```

---

## Development Guidelines

### Code Review Checklist

Before approving PRs, verify:

- [ ] No hardcoded secrets or API keys
- [ ] Input validation implemented
- [ ] Output properly escaped
- [ ] Error messages don't leak sensitive info
- [ ] Rate limiting on user actions
- [ ] Logging doesn't expose PII
- [ ] Dependencies updated and audited
- [ ] Tests include security scenarios
- [ ] Documentation updated

### Git Commit Security

**Never commit:**
```bash
# Check before committing
git diff --staged

# Search for secrets
git grep -i "password\|secret\|api_key\|token"
```

**Use git hooks:**
```bash
# .git/hooks/pre-commit
#!/bin/sh
if git diff --staged | grep -i "password\|secret\|api_key"; then
  echo "Possible secret detected!"
  exit 1
fi
```

### Security Testing

Write security-focused tests:

```typescript
// ContactForm.test.tsx
describe('ContactForm Security', () => {
  it('should prevent XSS in name field', () => {
    const malicious = '<script>alert("xss")</script>';
    // Test that script tags are stripped
  });
  
  it('should enforce rate limiting', () => {
    // Test that rapid submissions are blocked
  });
  
  it('should sanitize all inputs', () => {
    // Test sanitization functions
  });
});
```

### Environment-Specific Behavior

```typescript
// Check environment
if (import.meta.env.DEV) {
  // Development-only code
  console.log('Debug info');
}

if (import.meta.env.PROD) {
  // Production-only code
  initializeMonitoring();
}
```

---

## Deployment Security

### Pre-Deployment Checklist

- [ ] All HIGH severity vulnerabilities fixed
- [ ] CSP configured correctly (no localhost URLs)
- [ ] HTTPS enforced
- [ ] Environment variables configured
- [ ] Source maps disabled in production
- [ ] Console logs removed from production build
- [ ] Error messages are user-friendly (no stack traces)
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Monitoring and alerting set up

### Production Build

```bash
# Build with security optimizations
npm run build

# Verify build output
ls -la dist/

# Check for accidentally included files
grep -r "localhost" dist/
grep -r "console.log" dist/
```

### Environment Variables

```bash
# Production .env (example)
NODE_ENV=production
VITE_API_URL=https://api.furniro.com
VITE_ENVIRONMENT=production
```

### Server Configuration

#### Nginx Example

```nginx
server {
    listen 443 ssl http2;
    server_name furniro.com;
    
    # SSL Configuration
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    
    # Security Headers
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self';" always;
    
    # HSTS
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    
    # Root directory
    root /var/www/furniro/dist;
    index index.html;
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Deny access to hidden files
    location ~ /\. {
        deny all;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name furniro.com;
    return 301 https://$server_name$request_uri;
}
```

### Continuous Monitoring

Implement monitoring for:
- Failed authentication attempts
- Rate limit violations
- Suspicious patterns in form submissions
- Unexpected errors
- Performance degradation
- Dependency vulnerabilities

---

## Incident Response

### Security Incident Process

1. **Detection**: Monitor logs and alerts
2. **Assessment**: Determine severity and scope
3. **Containment**: Isolate affected systems
4. **Eradication**: Remove threat
5. **Recovery**: Restore normal operations
6. **Lessons Learned**: Document and improve

### Reporting Vulnerabilities

If you discover a security vulnerability:

1. **DO NOT** open a public GitHub issue
2. Email security@furniro.com with details
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### Response Timeline

- **Critical**: Response within 24 hours, fix within 72 hours
- **High**: Response within 48 hours, fix within 1 week
- **Medium**: Response within 1 week, fix within 2 weeks
- **Low**: Response within 2 weeks, fix in next release

---

## Security Resources

### Tools

- **npm audit**: Dependency vulnerability scanning
- **ESLint**: Static code analysis with security rules
- **TypeScript**: Type safety to prevent bugs
- **Git Secrets**: Prevent committing secrets
- **OWASP ZAP**: Web application security scanner

### References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [React Security Best Practices](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
- [CWE Top 25](https://cwe.mitre.org/top25/)

### Training

All developers should complete:
- OWASP Top 10 training
- Secure coding practices
- React security guidelines
- Git secrets management

---

## Maintenance Schedule

### Daily
- Monitor security alerts
- Review error logs
- Check rate limit violations

### Weekly
- Run npm audit
- Review dependency updates
- Check for security advisories

### Monthly
- Security code review
- Update documentation
- Review access controls
- Test incident response procedures

### Quarterly
- External security audit
- Penetration testing
- Update security policies
- Training refresh

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-12-10 | Initial security best practices document |

---

## Contact

For security concerns or questions:
- **Security Team**: security@furniro.com
- **Lead Developer**: dev@furniro.com
- **Emergency**: +1-XXX-XXX-XXXX (24/7)

---

**Remember: Security is everyone's responsibility. When in doubt, ask!**
