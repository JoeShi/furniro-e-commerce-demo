# 安全快速参考 (Security Quick Reference)

## 开发者必读 (Developer Must-Read)

本文档提供安全最佳实践的快速参考。

This document provides a quick reference for security best practices.

## 🚨 关键安全规则 (Critical Security Rules)

### 1. 永远不要记录敏感数据 (Never Log Sensitive Data)

❌ **错误做法**:
```typescript
console.log('User data:', formData);
console.log('Email:', email);
console.log('Password:', password);
```

✅ **正确做法**:
```typescript
// 在开发中，只记录非敏感信息
if (process.env.NODE_ENV === 'development') {
  console.log('Form submitted successfully');
}

// 生产环境完全禁用
```

### 2. 始终清理用户输入 (Always Sanitize User Input)

❌ **错误做法**:
```typescript
// 直接使用用户输入
const name = userInput;
element.innerHTML = userInput;
```

✅ **正确做法**:
```typescript
import { sanitizeInput, sanitizeFormData } from '@/utils/security';

// 清理单个输入
const name = sanitizeInput(userInput);

// 清理整个表单
const cleanData = sanitizeFormData(formData);
```

### 3. 验证所有输入 (Validate All Inputs)

✅ **实施验证**:
```typescript
// 客户端验证
const errors = validateForm(data);

// 后端也必须验证（永远不要只依赖客户端验证）
```

## 🛡️ 使用安全工具 (Using Security Utilities)

### 导入安全工具 (Import Security Tools)

```typescript
import { 
  escapeHtml,        // HTML 实体编码
  sanitizeInput,     // 通用输入清理
  sanitizeEmail,     // 邮箱验证和清理
  sanitizeFormData   // 表单数据清理
} from '@/utils/security';
```

### HTML 实体编码 (HTML Entity Encoding)

```typescript
// 转义 HTML 特殊字符
const userInput = '<script>alert("XSS")</script>';
const safe = escapeHtml(userInput);
// 结果: '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;'
```

**何时使用**:
- 显示用户生成的内容
- 在 HTML 属性中使用用户输入
- 任何可能包含 HTML 的文本

### 通用输入清理 (General Input Sanitization)

```typescript
// 清理用户输入
const userInput = '  <b>Hello</b>  ';
const sanitized = sanitizeInput(userInput);
// 结果: '&lt;b&gt;Hello&lt;&#x2F;b&gt;'

// 带长度限制
const sanitized = sanitizeInput(userInput, 100);
```

**执行的操作**:
1. ✅ 移除前后空白
2. ✅ 限制最大长度
3. ✅ 移除零宽字符
4. ✅ HTML 实体编码

### 邮箱验证和清理 (Email Validation and Sanitization)

```typescript
// 验证和清理邮箱
const email = sanitizeEmail('USER@EXAMPLE.COM');
// 结果: 'user@example.com'

const invalid = sanitizeEmail('<script>@evil.com');
// 结果: '' (空字符串，表示无效)
```

**何时使用**:
- 处理邮箱输入
- 发送邮件前
- 存储邮箱地址前

### 表单数据清理 (Form Data Sanitization)

```typescript
// 清理整个表单对象
const formData = {
  name: '<script>evil</script>',
  email: 'TEST@EXAMPLE.COM',
  message: '  Hello  '
};

const sanitized = sanitizeFormData(formData);
// 结果:
// {
//   name: '&lt;script&gt;evil&lt;&#x2F;script&gt;',
//   email: 'test@example.com',
//   message: 'Hello'
// }
```

**何时使用**:
- 表单提交时
- API 请求前
- 数据存储前

## 📋 表单验证模式 (Form Validation Patterns)

### 完整的表单验证示例

```typescript
import { useState } from 'react';
import { sanitizeFormData } from '@/utils/security';

function MyForm() {
  const [formData, setFormData] = useState({ /* ... */ });
  const [errors, setErrors] = useState({});

  const validateForm = (data) => {
    const newErrors = {};
    
    // 姓名验证
    if (!data.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (data.name.length > 100) {
      newErrors.name = 'Name must not exceed 100 characters';
    }
    
    // 邮箱验证
    if (!data.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. 清理输入
    const sanitizedData = sanitizeFormData(formData);
    
    // 2. 验证
    const validationErrors = validateForm(sanitizedData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    // 3. 提交（通过 HTTPS API）
    // submitToAPI(sanitizedData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* 表单字段 */}
    </form>
  );
}
```

## 🔒 CSP 策略 (CSP Policy)

### 当前 CSP 配置

在 `index.html` 中:
```html
<meta http-equiv="Content-Security-Policy" 
  content="default-src 'self'; 
           script-src 'self' 'unsafe-inline'; 
           style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
           font-src 'self' https://fonts.gstatic.com; 
           img-src 'self' data: http://localhost:3845; 
           connect-src 'self' http://localhost:3845; 
           frame-ancestors 'none'; 
           form-action 'self'; 
           base-uri 'self'; 
           object-src 'none';"
/>
```

### 添加新的外部资源

如果需要添加新的外部资源（如 CDN、API）:

1. **图片** - 更新 `img-src`:
   ```
   img-src 'self' data: https://cdn.example.com;
   ```

2. **脚本** - 更新 `script-src`:
   ```
   script-src 'self' 'unsafe-inline' https://trusted-cdn.com;
   ```

3. **API** - 更新 `connect-src`:
   ```
   connect-src 'self' https://api.example.com;
   ```

## 🚀 安全响应头 (Security Response Headers)

### 配置位置

在 `vite.config.ts` 中的 `server.headers` 和 `preview.headers`:

```typescript
headers: {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
}
```

### 生产环境额外配置

在生产环境（HTTPS）中，取消注释:
```typescript
'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload'
```

## ⚠️ 常见安全陷阱 (Common Security Pitfalls)

### 1. innerHTML 使用

❌ **危险**:
```typescript
element.innerHTML = userInput;  // XSS 风险！
```

✅ **安全**:
```typescript
import { escapeHtml } from '@/utils/security';
element.textContent = userInput;  // 首选
// 或
element.innerHTML = escapeHtml(userInput);  // 如果需要
```

### 2. 动态脚本生成

❌ **危险**:
```typescript
eval(userInput);  // 永远不要这样做！
new Function(userInput)();  // 也很危险！
```

✅ **安全**:
```typescript
// 避免动态代码执行
// 使用配置对象或预定义的功能
```

### 3. URL 处理

❌ **危险**:
```typescript
window.location = userInput;  // 可能导致 JavaScript URI
```

✅ **安全**:
```typescript
// 验证 URL
try {
  const url = new URL(userInput);
  if (url.protocol === 'http:' || url.protocol === 'https:') {
    window.location = url.href;
  }
} catch {
  // 无效 URL
}
```

### 4. 本地存储

❌ **危险**:
```typescript
localStorage.setItem('password', password);  // 永远不要存储敏感数据！
```

✅ **安全**:
```typescript
// 不在本地存储敏感数据
// 使用 HTTP-only cookies（后端设置）
```

## 🧪 测试安全功能 (Testing Security Features)

### 单元测试示例

```typescript
import { describe, it, expect } from 'vitest';
import { sanitizeInput } from '@/utils/security';

describe('Security', () => {
  it('should prevent XSS', () => {
    const malicious = '<script>alert("XSS")</script>';
    const sanitized = sanitizeInput(malicious);
    
    expect(sanitized).not.toContain('<script>');
    expect(sanitized).toContain('&lt;script&gt;');
  });
});
```

### 手动测试

在表单中尝试输入:
```html
<script>alert('XSS')</script>
<img src=x onerror="alert(1)">
<iframe src="javascript:alert(1)"></iframe>
```

**预期**: 所有脚本被转义，不执行

## 📚 学习资源 (Learning Resources)

### 必读文档
- [OWASP Top 10](https://owasp.org/Top10/)
- [XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Content Security Policy](https://content-security-policy.com/)

### 工具推荐
- [OWASP ZAP](https://www.zaproxy.org/) - 安全扫描
- [SecurityHeaders.com](https://securityheaders.com/) - 响应头检查
- [npm audit](https://docs.npmjs.com/cli/v8/commands/npm-audit) - 依赖审计

## 🔧 快速命令 (Quick Commands)

```bash
# 运行安全测试
npm test security.test.ts

# 检查依赖漏洞
npm audit

# 修复可修复的漏洞
npm audit fix

# 构建生产版本
npm run build

# 预览生产构建（测试安全头）
npm run preview
```

## 📞 获取帮助 (Getting Help)

如果遇到安全问题或有疑问:

1. **查看文档**: 阅读 `SECURITY.md`
2. **运行测试**: `npm test`
3. **检查控制台**: 查看 CSP 违规报告
4. **联系团队**: 报告安全漏洞

## ✅ 安全检查清单 (Security Checklist)

在提交代码前，确保:

- [ ] 所有用户输入都经过清理
- [ ] 没有 console.log 记录敏感数据
- [ ] 表单验证正确实施
- [ ] 所有测试通过
- [ ] CSP 策略没有被削弱
- [ ] 没有使用危险的函数（eval, innerHTML）
- [ ] 依赖没有已知漏洞（npm audit）

---

**记住**: 安全是每个人的责任！🔒

**Last Updated**: 2024
**Version**: 1.0.0
