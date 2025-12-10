import { describe, it, expect } from 'vitest';
import {
  sanitizeInput,
  sanitizeEmail,
  sanitizeName,
  sanitizeSubject,
  sanitizeMessage,
  sanitizeUrl,
  escapeHtml
} from './sanitization';

describe('sanitization utilities', () => {
  describe('sanitizeInput', () => {
    it('should remove angle brackets', () => {
      expect(sanitizeInput('<script>alert(1)</script>')).toBe('scriptalert(1)/script');
      expect(sanitizeInput('Hello <b>World</b>')).toBe('Hello bWorld/b');
    });

    it('should remove null bytes', () => {
      expect(sanitizeInput('test\0data')).toBe('testdata');
    });

    it('should remove control characters', () => {
      expect(sanitizeInput('test\x01data')).toBe('testdata');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello');
    });

    it('should enforce length limit', () => {
      const long = 'a'.repeat(2000);
      expect(sanitizeInput(long)).toHaveLength(1000);
    });
  });

  describe('sanitizeEmail', () => {
    it('should convert to lowercase', () => {
      expect(sanitizeEmail('TEST@EXAMPLE.COM')).toBe('test@example.com');
    });

    it('should remove invalid characters', () => {
      expect(sanitizeEmail('test<>@example.com')).toBe('test@example.com');
    });

    it('should trim whitespace', () => {
      expect(sanitizeEmail('  test@example.com  ')).toBe('test@example.com');
    });

    it('should enforce RFC 5321 length limit', () => {
      const long = 'a'.repeat(300) + '@example.com';
      expect(sanitizeEmail(long)).toHaveLength(254);
    });
  });

  describe('sanitizeName', () => {
    it('should allow letters and valid characters', () => {
      expect(sanitizeName("John O'Brien-Smith")).toBe("John O'Brien-Smith");
    });

    it('should remove numbers', () => {
      expect(sanitizeName('John123')).toBe('John');
    });

    it('should remove special characters', () => {
      expect(sanitizeName('John@Doe#')).toBe('JohnDoe');
    });

    it('should normalize multiple spaces', () => {
      expect(sanitizeName('John    Doe')).toBe('John Doe');
    });

    it('should enforce length limit', () => {
      const long = 'a'.repeat(200);
      expect(sanitizeName(long)).toHaveLength(100);
    });
  });

  describe('sanitizeSubject', () => {
    it('should remove control characters', () => {
      expect(sanitizeSubject('Subject\x01Line')).toBe('SubjectLine');
    });

    it('should remove angle brackets', () => {
      expect(sanitizeSubject('Subject <script>')).toBe('Subject script');
    });

    it('should normalize spaces', () => {
      expect(sanitizeSubject('Subject    Line')).toBe('Subject Line');
    });

    it('should enforce length limit', () => {
      const long = 'a'.repeat(300);
      expect(sanitizeSubject(long)).toHaveLength(200);
    });
  });

  describe('sanitizeMessage', () => {
    it('should remove null bytes', () => {
      expect(sanitizeMessage('Message\0content')).toBe('Messagecontent');
    });

    it('should remove angle brackets', () => {
      expect(sanitizeMessage('Hello <script>alert(1)</script>')).toBe('Hello scriptalert(1)/script');
    });

    it('should trim whitespace', () => {
      expect(sanitizeMessage('  Message  ')).toBe('Message');
    });

    it('should enforce length limit', () => {
      const long = 'a'.repeat(6000);
      expect(sanitizeMessage(long)).toHaveLength(5000);
    });
  });

  describe('sanitizeUrl', () => {
    it('should accept valid HTTP URLs', () => {
      expect(sanitizeUrl('http://example.com')).toBe('http://example.com/');
    });

    it('should accept valid HTTPS URLs', () => {
      expect(sanitizeUrl('https://example.com')).toBe('https://example.com/');
    });

    it('should accept mailto URLs', () => {
      expect(sanitizeUrl('mailto:test@example.com')).toBe('mailto:test@example.com');
    });

    it('should reject javascript URLs', () => {
      expect(sanitizeUrl('javascript:alert(1)')).toBe('');
    });

    it('should reject data URLs', () => {
      expect(sanitizeUrl('data:text/html,<script>alert(1)</script>')).toBe('');
    });

    it('should reject invalid URLs', () => {
      expect(sanitizeUrl('not a url')).toBe('');
      expect(sanitizeUrl('ftp://example.com')).toBe('');
    });
  });

  describe('escapeHtml', () => {
    it('should escape angle brackets', () => {
      expect(escapeHtml('<div>test</div>')).toBe('&lt;div&gt;test&lt;&#x2F;div&gt;');
    });

    it('should escape ampersands', () => {
      expect(escapeHtml('Tom & Jerry')).toBe('Tom &amp; Jerry');
    });

    it('should escape quotes', () => {
      expect(escapeHtml('"hello" and \'world\'')).toBe('&quot;hello&quot; and &#x27;world&#x27;');
    });

    it('should escape forward slashes', () => {
      expect(escapeHtml('</script>')).toBe('&lt;&#x2F;script&gt;');
    });

    it('should handle empty strings', () => {
      expect(escapeHtml('')).toBe('');
    });

    it('should handle strings without special characters', () => {
      expect(escapeHtml('Hello World')).toBe('Hello World');
    });
  });
});
