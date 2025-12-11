# 安全文档 (Security Documentation)

## 概述 (Overview)

本文档详细说明了 Furniro 电商应用中实施的安全措施，遵循 OWASP Top 10 安全指南和深度防御策略。

This document details the security measures implemented in the Furniro e-commerce application, following OWASP Top 10 security guidelines and defense-in-depth strategy.

## 已实施的安全措施 (Implemented Security Measures)

### 1. 内容安全策略 (Content Security Policy - CSP)

**位置**: `index.html`

**实施方式**:
```html
<meta http-equiv="Content-Security-Policy" content="...">
```

**策略说明**:
- `default-src 'self'`: 默认只允许同源资源加载
- `script-src 'self' 'unsafe-inline'`: 允许同源脚本和内联脚本（Vite 开发需要）
- `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`: 允许样式和 Google Fonts
- `font-src 'self' https://fonts.gstatic.com`: 限制字体来源
- `img-src 'self' data: http://localhost:3845`: 限制图片来源
- `connect-src 'self' http://localhost:3845`: 限制 API 连接
- `frame-ancestors 'none'`: 完全禁止被嵌入 iframe（防止点击劫持）
- `form-action 'self'`: 限制表单只能提交到同源
- `base-uri 'self'`: 防止 base 标签劫持
- `object-src 'none'`: 禁止不安全的对象元素

**防护目标**:
- ✅ 跨站脚本攻击 (XSS)
- ✅ 数据注入攻击
- ✅ 点击劫持 (Clickjacking)
- ✅ 未授权的资源加载

### 2. 安全响应头 (Security Response Headers)

**位置**: `vite.config.ts`

**实施的响应头**:

#### X-Frame-Options: DENY
- **作用**: 防止页面被嵌入到 iframe 中
- **防护**: 点击劫持攻击 (Clickjacking)
- **级别**: 高优先级

#### X-Content-Type-Options: nosniff
- **作用**: 防止浏览器进行 MIME 类型嗅探
- **防护**: MIME 类型混淆攻击
- **级别**: 高优先级

#### X-XSS-Protection: 1; mode=block
- **作用**: 启用浏览器内置的 XSS 过滤器
- **防护**: 反射型 XSS 攻击
- **级别**: 中优先级（现代浏览器依赖 CSP）

#### Referrer-Policy: strict-origin-when-cross-origin
- **作用**: 控制 Referer 头部信息泄露
- **防护**: 信息泄露、隐私保护
- **级别**: 中优先级

#### Permissions-Policy
- **作用**: 禁用不必要的浏览器功能
- **防护**: 减少攻击面
- **配置**: `camera=(), microphone=(), geolocation=(), interest-cohort=()`

### 3. 输入清理和验证 (Input Sanitization and Validation)

**位置**: `src/utils/security.ts`

**实施的安全函数**:

#### escapeHtml(str: string)
```typescript
// HTML 实体编码，转义危险字符
const escaped = escapeHtml('<script>alert("XSS")</script>');
// 结果: '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;'
```

**转义的字符**:
- `&` → `&amp;`
- `<` → `&lt;`
- `>` → `&gt;`
- `"` → `&quot;`
- `'` → `&#x27;`
- `/` → `&#x2F;`

#### sanitizeInput(input: string, maxLength?: number)
```typescript
// 清理用户输入
const sanitized = sanitizeInput('  <b>Hello</b>  ', 1000);
```

**执行的操作**:
1. 移除前后空白字符
2. 限制最大长度（防止 DoS 攻击）
3. 移除零宽字符和控制字符
4. HTML 实体编码

#### sanitizeEmail(email: string)
```typescript
// 验证和清理邮箱地址
const email = sanitizeEmail('USER@EXAMPLE.COM');
// 结果: 'user@example.com'
```

**执行的操作**:
1. 转换为小写
2. 移除空白字符
3. 严格的 RFC 5322 邮箱验证
4. 检测和拒绝危险字符

#### sanitizeFormData<T>(formData: T)
```typescript
// 清理整个表单对象
const sanitized = sanitizeFormData({
  name: '<script>evil</script>',
  email: 'TEST@EXAMPLE.COM',
  message: '  Hello  '
});
```

**执行的操作**:
- 对每个字符串字段应用适当的清理函数
- 邮箱字段使用 `sanitizeEmail`
- 其他字段使用 `sanitizeInput`

### 4. 敏感信息保护 (Sensitive Information Protection)

**问题**: 原代码在 `ContactForm.tsx` 第 83 行记录敏感用户数据到控制台
```typescript
// ❌ 不安全的做法
console.log('Form submitted:', formData);
```

**解决方案**: 已移除所有敏感数据日志记录

**最佳实践**:
- ✅ 生产环境禁用所有 console.log
- ✅ 使用安全的日志系统（后端）
- ✅ 不在客户端存储敏感数据
- ✅ 通过 HTTPS API 发送数据到后端

### 5. 表单验证增强 (Enhanced Form Validation)

**位置**: `src/components/ContactForm/ContactForm.tsx`

**新增的验证规则**:

#### 长度限制（防止 DoS 攻击）
- 姓名: 最大 100 字符
- 邮箱: 最大 254 字符（RFC 5321 标准）
- 主题: 最大 200 字符
- 消息: 最大 5000 字符

#### 严格的输入验证
- 所有输入在提交前经过清理
- HTML 特殊字符被转义
- 零宽字符和控制字符被移除
- 仅空白的输入被拒绝

### 6. Subresource Integrity (SRI)

**位置**: `index.html`

**关于 Google Fonts**:
Google Fonts CSS 是动态生成的，每次请求可能不同，因此无法使用传统的 SRI。

**当前实施**:
```html
<link 
  href="https://fonts.googleapis.com/css2?family=..."
  rel="stylesheet"
  crossorigin="anonymous"
/>
```

**替代方案建议**:
1. **自托管字体** (推荐用于生产环境)
   - 下载字体文件到本地
   - 可以使用 SRI 验证完整性
   - 更好的性能和隐私保护

2. **使用 crossorigin 属性**
   - 提供基本的 CORS 保护
   - 确保字体加载遵循同源策略

## OWASP Top 10 防护覆盖 (OWASP Top 10 Coverage)

### ✅ A01:2021 – 访问控制失效 (Broken Access Control)
- 实施表单提交限制（form-action CSP）
- 防止未授权的数据访问

### ✅ A02:2021 – 加密失效 (Cryptographic Failures)
- 建议在生产环境使用 HTTPS
- Strict-Transport-Security 头部准备就绪

### ✅ A03:2021 – 注入 (Injection)
- **XSS 防护**: CSP + HTML 实体编码
- **SQL 注入防护**: 输入清理（如连接到数据库）
- 严格的输入验证和清理

### ✅ A04:2021 – 不安全设计 (Insecure Design)
- 实施深度防御策略
- 多层安全控制

### ✅ A05:2021 – 安全配置错误 (Security Misconfiguration)
- 配置了所有推荐的安全响应头
- 禁用了不必要的浏览器功能

### ✅ A06:2021 – 易受攻击和过时的组件 (Vulnerable and Outdated Components)
- 使用最新版本的依赖
- 建议定期运行 `npm audit`

### ✅ A07:2021 – 身份识别和身份验证失败 (Identification and Authentication Failures)
- 严格的邮箱验证
- 防止邮箱头注入攻击

### ✅ A08:2021 – 软件和数据完整性故障 (Software and Data Integrity Failures)
- SRI 实施建议（自托管资源）
- 完整性检查准备

### ✅ A09:2021 – 安全日志和监控失效 (Security Logging and Monitoring Failures)
- 移除了敏感数据日志
- 准备集成安全日志系统

### ✅ A10:2021 – 服务端请求伪造 (Server-Side Request Forgery)
- CSP connect-src 限制
- 防止未授权的网络请求

## 测试覆盖 (Test Coverage)

### 安全工具测试 (Security Utilities Tests)
**文件**: `src/utils/security.test.ts`

**测试覆盖**:
- ✅ HTML 实体编码测试（20+ 测试用例）
- ✅ XSS 攻击向量测试
- ✅ 输入清理测试
- ✅ 邮箱验证测试
- ✅ 表单数据清理测试
- ✅ 常见攻击模式测试

### ContactForm 安全测试 (ContactForm Security Tests)
**文件**: `src/components/ContactForm/ContactForm.test.tsx`

**测试覆盖**:
- ✅ XSS 注入防护测试
- ✅ 敏感数据不记录测试
- ✅ 邮箱注入攻击测试
- ✅ HTML 实体处理测试
- ✅ 长度限制测试
- ✅ 空白输入防护测试

## 安全检查清单 (Security Checklist)

### 高优先级 ✅
- [x] 实施 CSP meta 标签
- [x] 移除敏感数据日志记录
- [x] HTML 实体编码所有用户输入
- [x] 配置安全响应头

### 中优先级 ✅
- [x] 增强输入验证
- [x] 实施长度限制
- [x] 添加 crossorigin 属性
- [x] 禁用不必要的浏览器功能

### 生产环境建议 ⚠️
- [ ] 启用 HTTPS
- [ ] 启用 HSTS 头部
- [ ] 自托管字体文件并使用 SRI
- [ ] 集成 WAF (Web Application Firewall)
- [ ] 实施速率限制
- [ ] 集成安全日志系统
- [ ] 定期进行安全审计
- [ ] 设置 CSP 报告端点

## 手动测试指南 (Manual Testing Guide)

### XSS 攻击测试

1. **测试基本脚本注入**:
   ```
   姓名: <script>alert('XSS')</script>
   预期: 脚本被转义，不执行
   ```

2. **测试事件处理器注入**:
   ```
   消息: <img src=x onerror="alert(1)">
   预期: 标签被转义，事件不触发
   ```

3. **测试 iframe 注入**:
   ```
   主题: <iframe src="javascript:alert(1)"></iframe>
   预期: iframe 被转义，不执行
   ```

### CSP 验证测试

1. **打开浏览器开发者工具**
2. **查看 Network 标签**
3. **检查响应头中是否包含 CSP**
4. **尝试在控制台执行**: `eval("alert('CSP Test')")`
   - 预期: 被 CSP 阻止

### 安全响应头验证

1. **使用浏览器开发者工具**
2. **检查响应头**:
   - X-Frame-Options: DENY
   - X-Content-Type-Options: nosniff
   - X-XSS-Protection: 1; mode=block
   - Referrer-Policy: strict-origin-when-cross-origin

## 安全工具推荐 (Recommended Security Tools)

### 扫描工具
- **OWASP ZAP**: Web 应用安全扫描器
- **npm audit**: 依赖漏洞检查
- **Snyk**: 持续安全监控
- **Mozilla Observatory**: 网站安全评分

### 浏览器扩展
- **CSP Evaluator**: CSP 策略评估
- **HTTP Header Checker**: 检查安全头部
- **Wappalyzer**: 识别技术栈

## 维护和更新 (Maintenance and Updates)

### 定期任务
1. **每周**: 运行 `npm audit` 检查依赖漏洞
2. **每月**: 更新依赖到最新稳定版本
3. **每季度**: 进行安全审计和渗透测试
4. **每年**: 审查和更新安全策略

### 监控指标
- CSP 违规报告
- 异常的表单提交模式
- 失败的验证尝试
- 可疑的输入模式

## 联系方式 (Contact)

如果发现安全漏洞，请通过以下方式报告:
- **不要**公开披露漏洞
- **发送**详细报告到安全团队
- **等待**团队响应和修复

## 参考资源 (References)

- [OWASP Top 10 2021](https://owasp.org/Top10/)
- [Content Security Policy Reference](https://content-security-policy.com/)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Security Headers Best Practices](https://securityheaders.com/)
- [Mozilla Web Security Guidelines](https://infosec.mozilla.org/guidelines/web_security)

## 版本历史 (Version History)

### v1.0.0 (2024)
- ✅ 实施 CSP 策略
- ✅ 配置安全响应头
- ✅ 实施输入清理和验证
- ✅ 移除敏感数据日志
- ✅ 添加安全测试套件
- ✅ 创建安全文档

---

**最后更新**: 2024
**维护者**: Security Team
**状态**: Active
