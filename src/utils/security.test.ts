import { describe, it, expect } from 'vitest';
import { 
  escapeHtml, 
  sanitizeInput, 
  sanitizeEmail, 
  sanitizeFormData 
} from './security';

describe('Security Utilities', () => {
  describe('escapeHtml', () => {
    it('应该转义 HTML 特殊字符', () => {
      const input = '<script>alert("XSS")</script>';
      const expected = '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;';
      expect(escapeHtml(input)).toBe(expected);
    });

    it('应该转义所有危险字符', () => {
      expect(escapeHtml('&')).toBe('&amp;');
      expect(escapeHtml('<')).toBe('&lt;');
      expect(escapeHtml('>')).toBe('&gt;');
      expect(escapeHtml('"')).toBe('&quot;');
      expect(escapeHtml("'")).toBe('&#x27;');
      expect(escapeHtml('/')).toBe('&#x2F;');
    });

    it('应该处理混合内容', () => {
      const input = 'Hello <b>World</b> & "Friends"';
      const expected = 'Hello &lt;b&gt;World&lt;&#x2F;b&gt; &amp; &quot;Friends&quot;';
      expect(escapeHtml(input)).toBe(expected);
    });

    it('应该处理空字符串', () => {
      expect(escapeHtml('')).toBe('');
    });

    it('应该处理没有特殊字符的普通文本', () => {
      const input = 'Hello World';
      expect(escapeHtml(input)).toBe(input);
    });

    it('应该防止 JavaScript 事件注入', () => {
      const input = '<img src=x onerror="alert(1)">';
      const result = escapeHtml(input);
      expect(result).not.toContain('<img');
      expect(result).not.toContain('onerror');
      expect(result).toContain('&lt;img');
    });

    it('应该防止 iframe 注入', () => {
      const input = '<iframe src="javascript:alert(1)"></iframe>';
      const result = escapeHtml(input);
      expect(result).not.toContain('<iframe');
      expect(result).toContain('&lt;iframe');
    });
  });

  describe('sanitizeInput', () => {
    it('应该移除前后空白并转义 HTML', () => {
      const input = '  <script>alert("XSS")</script>  ';
      const result = sanitizeInput(input);
      expect(result).not.toContain('<script>');
      expect(result).toContain('&lt;script&gt;');
    });

    it('应该移除零宽字符', () => {
      const input = 'Hello\u200B\u200C\u200DWorld';
      const result = sanitizeInput(input);
      expect(result).toBe('HelloWorld');
    });

    it('应该移除控制字符', () => {
      const input = 'Hello\u0000\u001F\u007FWorld';
      const result = sanitizeInput(input);
      expect(result).toBe('HelloWorld');
    });

    it('应该限制输入长度', () => {
      const input = 'a'.repeat(15000);
      const result = sanitizeInput(input, 10000);
      expect(result.length).toBe(10000);
    });

    it('应该处理空字符串', () => {
      expect(sanitizeInput('')).toBe('');
    });

    it('应该处理普通文本', () => {
      const input = 'Hello World';
      expect(sanitizeInput(input)).toBe(input);
    });

    it('应该防止 SQL 注入尝试', () => {
      const input = "'; DROP TABLE users; --";
      const result = sanitizeInput(input);
      expect(result).toContain('&#x27;');
      expect(result).not.toContain("'");
    });

    it('应该防止多行脚本注入', () => {
      const input = `<script>
        var evil = "malicious";
        alert(evil);
      </script>`;
      const result = sanitizeInput(input);
      expect(result).not.toContain('<script>');
      expect(result).toContain('&lt;script&gt;');
    });
  });

  describe('sanitizeEmail', () => {
    it('应该验证并清理有效的邮箱地址', () => {
      expect(sanitizeEmail('user@example.com')).toBe('user@example.com');
      expect(sanitizeEmail('  USER@EXAMPLE.COM  ')).toBe('user@example.com');
      expect(sanitizeEmail('test.user@sub.example.com')).toBe('test.user@sub.example.com');
    });

    it('应该拒绝无效的邮箱格式', () => {
      expect(sanitizeEmail('invalid')).toBe('');
      expect(sanitizeEmail('@example.com')).toBe('');
      expect(sanitizeEmail('user@')).toBe('');
      expect(sanitizeEmail('user @example.com')).toBe('');
    });

    it('应该拒绝包含危险字符的邮箱', () => {
      expect(sanitizeEmail('<script>@evil.com')).toBe('');
      expect(sanitizeEmail('user"@example.com')).toBe('');
      expect(sanitizeEmail("user'@example.com")).toBe('');
      expect(sanitizeEmail('user;@example.com')).toBe('');
      expect(sanitizeEmail('user()@example.com')).toBe('');
    });

    it('应该处理空字符串', () => {
      expect(sanitizeEmail('')).toBe('');
    });

    it('应该转换为小写', () => {
      expect(sanitizeEmail('USER@EXAMPLE.COM')).toBe('user@example.com');
    });

    it('应该接受带有特殊字符的有效邮箱', () => {
      expect(sanitizeEmail('user+tag@example.com')).toBe('user+tag@example.com');
      expect(sanitizeEmail('user_name@example.com')).toBe('user_name@example.com');
      expect(sanitizeEmail('user.name@example.com')).toBe('user.name@example.com');
    });

    it('应该防止邮箱头注入攻击', () => {
      expect(sanitizeEmail('user@example.com\nBcc:attacker@evil.com')).toBe('');
      expect(sanitizeEmail('user@example.com%0ABcc:attacker@evil.com')).toBe('');
    });
  });

  describe('sanitizeFormData', () => {
    it('应该清理表单对象中的所有字符串字段', () => {
      const formData = {
        name: '  <script>alert("XSS")</script>  ',
        email: '  USER@EXAMPLE.COM  ',
        subject: 'Test Subject',
        message: '  Hello <b>World</b>  '
      };

      const result = sanitizeFormData(formData);

      expect(result.name).not.toContain('<script>');
      expect(result.name).toContain('&lt;script&gt;');
      expect(result.email).toBe('user@example.com');
      expect(result.subject).toBe('Test Subject');
      expect(result.message).toContain('&lt;b&gt;');
    });

    it('应该处理空表单数据', () => {
      const formData = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };

      const result = sanitizeFormData(formData);

      expect(result.name).toBe('');
      expect(result.email).toBe('');
      expect(result.subject).toBe('');
      expect(result.message).toBe('');
    });

    it('应该保留非字符串字段不变', () => {
      const formData = {
        name: 'John Doe',
        age: 30,
        active: true,
        data: { nested: 'value' }
      };

      const result = sanitizeFormData(formData);

      expect(result.name).toBe('John Doe');
      expect(result.age).toBe(30);
      expect(result.active).toBe(true);
      expect(result.data).toEqual({ nested: 'value' });
    });

    it('应该处理无效邮箱', () => {
      const formData = {
        name: 'John Doe',
        email: 'invalid-email',
        message: 'Hello'
      };

      const result = sanitizeFormData(formData);

      expect(result.name).toBe('John Doe');
      expect(result.email).toBe('');
      expect(result.message).toBe('Hello');
    });

    it('应该防止多个字段的 XSS 攻击', () => {
      const formData = {
        name: '<img src=x onerror="alert(1)">',
        email: 'test@example.com',
        subject: '<script>evil()</script>',
        message: 'javascript:alert(1)'
      };

      const result = sanitizeFormData(formData);

      expect(result.name).not.toContain('<img');
      expect(result.name).toContain('&lt;img');
      expect(result.email).toBe('test@example.com');
      expect(result.subject).not.toContain('<script>');
      expect(result.subject).toContain('&lt;script&gt;');
      expect(result.message).toContain('javascript:alert(1)'); // 注意：这会被转义
    });

    it('应该不修改原始对象', () => {
      const formData = {
        name: '<test>',
        email: 'test@example.com'
      };

      const original = { ...formData };
      sanitizeFormData(formData);

      expect(formData).toEqual(original);
    });
  });

  describe('XSS Attack Vectors', () => {
    it('应该防止常见的 XSS 攻击向量', () => {
      const attacks = [
        '<script>alert("XSS")</script>',
        '<img src=x onerror="alert(1)">',
        '<svg onload="alert(1)">',
        '<iframe src="javascript:alert(1)"></iframe>',
        '<body onload="alert(1)">',
        '<input onfocus="alert(1)" autofocus>',
        '<select onfocus="alert(1)" autofocus>',
        '<textarea onfocus="alert(1)" autofocus>',
        '<marquee onstart="alert(1)">',
        '<div style="background:url(javascript:alert(1))">',
      ];

      attacks.forEach(attack => {
        const result = sanitizeInput(attack);
        expect(result).not.toContain('<script');
        expect(result).not.toContain('<img');
        expect(result).not.toContain('<iframe');
        expect(result).not.toContain('onerror');
        expect(result).not.toContain('onload');
        expect(result).not.toContain('onfocus');
      });
    });
  });
});
