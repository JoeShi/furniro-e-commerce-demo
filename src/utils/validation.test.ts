import { describe, it, expect } from 'vitest';
import { 
  isValidEmail, 
  isValidName, 
  isValidMessage, 
  isValidSubject, 
  containsMaliciousContent 
} from './validation';

describe('validation utilities', () => {
  describe('isValidEmail', () => {
    it('should accept valid email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@example.com')).toBe(true);
      expect(isValidEmail('user+tag@example.co.uk')).toBe(true);
      expect(isValidEmail('test123@test-domain.com')).toBe(true);
    });

    it('should reject invalid email addresses', () => {
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('not-an-email')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('user@')).toBe(false);
      expect(isValidEmail('user@domain')).toBe(false);
      expect(isValidEmail('user@@domain.com')).toBe(false);
    });

    it('should enforce RFC 5321 length constraints', () => {
      const longLocal = 'a'.repeat(65) + '@example.com';
      expect(isValidEmail(longLocal)).toBe(false);
      
      const longDomain = 'user@' + 'a'.repeat(256) + '.com';
      expect(isValidEmail(longDomain)).toBe(false);
      
      const tooLong = 'a'.repeat(255) + '@example.com';
      expect(isValidEmail(tooLong)).toBe(false);
    });
  });

  describe('isValidName', () => {
    it('should accept valid names', () => {
      expect(isValidName('John Doe')).toBe(true);
      expect(isValidName('Mary-Jane')).toBe(true);
      expect(isValidName("O'Brien")).toBe(true);
      expect(isValidName('José García')).toBe(true);
    });

    it('should reject invalid names', () => {
      expect(isValidName('A')).toBe(false); // Too short
      expect(isValidName('John123')).toBe(false); // Contains numbers
      expect(isValidName('John@Doe')).toBe(false); // Contains special chars
      expect(isValidName(' John')).toBe(false); // Starts with space
      expect(isValidName('John ')).toBe(false); // Ends with space
    });

    it('should enforce length constraints', () => {
      expect(isValidName('Jo')).toBe(true); // Minimum
      expect(isValidName('a'.repeat(100))).toBe(true); // Maximum
      expect(isValidName('a'.repeat(101))).toBe(false); // Too long
    });
  });

  describe('isValidMessage', () => {
    it('should accept valid messages', () => {
      expect(isValidMessage('This is a valid message for testing.')).toBe(true);
      expect(isValidMessage('Hello! How are you doing today?')).toBe(true);
    });

    it('should reject messages that are too short', () => {
      expect(isValidMessage('Too short')).toBe(false);
      expect(isValidMessage('Hi there!')).toBe(false);
    });

    it('should reject messages with malicious patterns', () => {
      expect(isValidMessage('<script>alert("xss")</script>')).toBe(false);
      expect(isValidMessage('Click here: javascript:alert(1)')).toBe(false);
      expect(isValidMessage('<iframe src="evil.com"></iframe>')).toBe(false);
    });

    it('should enforce length constraints', () => {
      const validMessage = 'a'.repeat(10);
      expect(isValidMessage(validMessage)).toBe(true);
      
      const tooLong = 'a'.repeat(5001);
      expect(isValidMessage(tooLong)).toBe(false);
    });
  });

  describe('isValidSubject', () => {
    it('should accept valid subjects', () => {
      expect(isValidSubject('Question about product')).toBe(true);
      expect(isValidSubject('')).toBe(true); // Empty is okay (optional)
    });

    it('should reject subjects with malicious content', () => {
      expect(isValidSubject('<script>alert("xss")</script>')).toBe(false);
      expect(isValidSubject('<iframe src="evil.com"></iframe>')).toBe(false);
    });

    it('should enforce length constraints', () => {
      const tooLong = 'a'.repeat(201);
      expect(isValidSubject(tooLong)).toBe(false);
    });
  });

  describe('containsMaliciousContent', () => {
    it('should detect script tags', () => {
      expect(containsMaliciousContent('<script>alert(1)</script>')).toBe(true);
      expect(containsMaliciousContent('<SCRIPT>alert(1)</SCRIPT>')).toBe(true);
    });

    it('should detect javascript URLs', () => {
      expect(containsMaliciousContent('javascript:alert(1)')).toBe(true);
      expect(containsMaliciousContent('JAVASCRIPT:alert(1)')).toBe(true);
    });

    it('should detect event handlers', () => {
      expect(containsMaliciousContent('onclick=alert(1)')).toBe(true);
      expect(containsMaliciousContent('onerror=alert(1)')).toBe(true);
    });

    it('should detect dangerous HTML tags', () => {
      expect(containsMaliciousContent('<iframe src="x"></iframe>')).toBe(true);
      expect(containsMaliciousContent('<object data="x"></object>')).toBe(true);
      expect(containsMaliciousContent('<embed src="x">')).toBe(true);
    });

    it('should detect eval and expression', () => {
      expect(containsMaliciousContent('eval(code)')).toBe(true);
      expect(containsMaliciousContent('expression(code)')).toBe(true);
    });

    it('should not flag safe content', () => {
      expect(containsMaliciousContent('This is a normal message')).toBe(false);
      expect(containsMaliciousContent('Hello, how are you?')).toBe(false);
    });
  });
});
