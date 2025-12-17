# 设计系统

Furniro 的设计系统定义了应用的视觉语言和设计规范，确保整个应用保持一致的用户体验。

## 设计原则

### 1. 一致性（Consistency）

- 使用统一的色彩、排版和间距
- 保持交互模式的一致性
- 统一的图标风格

### 2. 层次感（Hierarchy）

- 清晰的视觉层级
- 重要信息突出显示
- 合理的内容组织

### 3. 响应式（Responsive）

- 移动优先的设计方法
- 适配多种屏幕尺寸
- 流畅的布局转换

### 4. 可访问性（Accessible）

- 足够的色彩对比度
- 清晰的焦点状态
- 支持屏幕阅读器

## 色彩系统

### 主色调（Primary Colors）

```css
/* 品牌金色 - 主要行动、强调元素 */
--color-primary: #B88E2F;
--color-primary-hover: #967024;  /* 悬停状态 */
--color-primary-light: #FFF3E3;  /* 浅色背景 */
```

**使用场景**：
- 主要按钮
- 链接悬停状态
- 重要标题
- 价格标签
- 品牌元素

**示例**：
```css
.button {
  background-color: var(--color-primary);
}

.button:hover {
  background-color: var(--color-primary-hover);
}

.hero-card {
  background-color: var(--color-primary-light);
}
```

### 中性色（Neutral Colors）

```css
/* 背景色 */
--color-white: #FFFFFF;
--color-light-bg: #F9F1E7;      /* 浅色背景 */
--color-feature-bg: #FAF3EA;    /* 特色区背景 */
--color-overlay: rgba(255, 255, 255, 0.5);  /* 遮罩层 */

/* 文本色 */
--color-black: #000000;
--color-text-primary: #333333;   /* 主要文本 */
--color-text-secondary: #666666; /* 次要文本 */
--color-gray-1: #3A3A3A;         /* 深灰色文本 */
--color-gray-2: #616161;         /* 中灰色文本 */
--color-gray-3: #898989;         /* 浅灰色文本 */
--color-gray-4: #9F9F9F;         /* 更浅灰色文本 */

/* 边框色 */
--color-border: #D9D9D9;
--color-border-light: #E5E5E5;
```

**使用场景**：
- 页面背景
- 卡片背景
- 文本内容
- 边框线条
- 输入框

### 状态色（State Colors）

```css
/* 成功 */
--color-success: #4CAF50;
--color-success-bg: #E8F5E9;

/* 错误 */
--color-error: #F44336;
--color-error-bg: #FFEBEE;

/* 警告 */
--color-warning: #FF9800;
--color-warning-bg: #FFF3E0;

/* 信息 */
--color-info: #2196F3;
--color-info-bg: #E3F2FD;
```

**使用场景**：
- 表单验证反馈
- 提示消息
- 状态标签

### 折扣和标签色（Label Colors）

```css
/* 折扣标签 */
--color-discount: #E97171;

/* 新品标签 */
--color-new: #2EC1AC;
```

## 排版系统

### 字体族（Font Family）

```css
:root {
  --font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 
                 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 
                 'Cantarell', sans-serif;
}
```

**字体备选**：
- 主字体：Poppins（从 Google Fonts 加载）
- 系统备选：使用系统默认无衬线字体

### 字体大小（Font Sizes）

```css
/* 标题尺寸 */
--font-size-h1: 52px;    /* 主标题 */
--font-size-h2: 48px;    /* 二级标题 */
--font-size-h3: 36px;    /* 三级标题 */
--font-size-h4: 32px;    /* 四级标题 */
--font-size-h5: 25px;    /* 五级标题 */
--font-size-h6: 20px;    /* 六级标题 */

/* 正文尺寸 */
--font-size-xl: 24px;    /* 超大文本 */
--font-size-lg: 20px;    /* 大文本 */
--font-size-base: 16px;  /* 基础文本 */
--font-size-sm: 14px;    /* 小文本 */
--font-size-xs: 12px;    /* 超小文本 */
```

**使用规范**：

| 元素 | 字号 | 字重 | 行高 | 使用场景 |
|------|------|------|------|---------|
| h1 | 52px | 700 | 1.2 | 页面主标题 |
| h2 | 48px | 600 | 1.2 | 区块标题 |
| h3 | 36px | 600 | 1.3 | 子区块标题 |
| h4 | 32px | 600 | 1.3 | 卡片标题 |
| h5 | 25px | 600 | 1.4 | 小标题 |
| h6 | 20px | 500 | 1.4 | 最小标题 |
| body | 16px | 400 | 1.5 | 正文内容 |
| small | 14px | 400 | 1.5 | 辅助文本 |

### 字体粗细（Font Weights）

```css
--font-weight-light: 300;
--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

### 行高（Line Heights）

```css
--line-height-tight: 1.2;   /* 紧凑 - 大标题 */
--line-height-snug: 1.3;    /* 适中 - 小标题 */
--line-height-normal: 1.5;  /* 正常 - 正文 */
--line-height-relaxed: 1.6; /* 放松 - 长文本 */
```

### 字母间距（Letter Spacing）

```css
--letter-spacing-tight: -0.02em;
--letter-spacing-normal: 0;
--letter-spacing-wide: 0.05em;
--letter-spacing-wider: 0.1em;
```

## 间距系统

### 间距比例（Spacing Scale）

基于 8px 的间距系统：

```css
--spacing-0: 0;
--spacing-1: 0.25rem;  /* 4px */
--spacing-2: 0.5rem;   /* 8px */
--spacing-3: 0.75rem;  /* 12px */
--spacing-4: 1rem;     /* 16px */
--spacing-5: 1.25rem;  /* 20px */
--spacing-6: 1.5rem;   /* 24px */
--spacing-8: 2rem;     /* 32px */
--spacing-10: 2.5rem;  /* 40px */
--spacing-12: 3rem;    /* 48px */
--spacing-16: 4rem;    /* 64px */
--spacing-20: 5rem;    /* 80px */
--spacing-24: 6rem;    /* 96px */
```

### 使用指南

**内边距（Padding）**：
- 小组件：`1rem` (16px)
- 中等组件：`1.5rem - 2rem` (24px-32px)
- 大组件：`3rem - 4rem` (48px-64px)
- 区块级：`4rem - 6rem` (64px-96px)

**外边距（Margin）**：
- 元素间距：`1rem - 2rem` (16px-32px)
- 区块间距：`2rem - 4rem` (32px-64px)
- 页面区间距：`4rem - 6rem` (64px-96px)

**示例**：
```css
/* 按钮内边距 */
.button {
  padding: 1rem 2rem;  /* 上下 16px，左右 32px */
}

/* 卡片内边距 */
.card {
  padding: 2rem;  /* 32px 各边 */
}

/* 区块间距 */
.section {
  margin-bottom: 4rem;  /* 64px */
}
```

## 圆角系统

```css
--border-radius-sm: 4px;    /* 小圆角 - 按钮、输入框 */
--border-radius-md: 8px;    /* 中圆角 - 卡片 */
--border-radius-lg: 10px;   /* 大圆角 - 大卡片 */
--border-radius-xl: 16px;   /* 超大圆角 - 特殊元素 */
--border-radius-full: 50%;  /* 圆形 - 头像、图标 */
```

## 阴影系统

```css
/* 卡片阴影 */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 2px 4px rgba(0, 0, 0, 0.05);
--shadow-lg: 0 4px 8px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 8px 16px rgba(0, 0, 0, 0.1);

/* 悬停阴影 */
--shadow-hover: 0 10px 20px rgba(0, 0, 0, 0.15);
```

**使用场景**：
- `shadow-sm`: 细微元素（输入框）
- `shadow-md`: 卡片、按钮
- `shadow-lg`: 浮动面板
- `shadow-xl`: 模态框
- `shadow-hover`: 悬停状态

## 断点系统

### 响应式断点

```css
--breakpoint-xs: 320px;   /* 小手机 */
--breakpoint-sm: 640px;   /* 大手机 */
--breakpoint-md: 768px;   /* 平板 */
--breakpoint-lg: 1024px;  /* 小桌面 */
--breakpoint-xl: 1440px;  /* 大桌面 */
```

### 媒体查询使用

```css
/* 移动优先 */
.component {
  /* 移动端样式 */
  width: 100%;
}

/* 平板及以上 */
@media (min-width: 768px) {
  .component {
    width: 50%;
  }
}

/* 桌面端及以上 */
@media (min-width: 1024px) {
  .component {
    width: 33.333%;
  }
}
```

### 网格列数

| 断点 | 容器宽度 | 列数（网格） | 间距 |
|------|---------|-------------|------|
| xs (<640px) | 100% | 1 | 16px |
| sm (640px-767px) | 100% | 2 | 16px |
| md (768px-1023px) | 100% | 2-3 | 24px |
| lg (1024px+) | 1440px | 4 | 32px |

## 组件样式规范

### 按钮（Buttons）

#### 主要按钮

```css
.buttonPrimary {
  padding: 1rem 2.5rem;
  background-color: #B88E2F;
  color: #FFFFFF;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.buttonPrimary:hover {
  background-color: #967024;
}

.buttonPrimary:active {
  background-color: #7D5C1E;
}

.buttonPrimary:disabled {
  background-color: #D9D9D9;
  cursor: not-allowed;
}
```

#### 次要按钮

```css
.buttonSecondary {
  padding: 1rem 2.5rem;
  background-color: transparent;
  color: #B88E2F;
  border: 1px solid #B88E2F;
  border-radius: 4px;
}

.buttonSecondary:hover {
  background-color: #B88E2F;
  color: #FFFFFF;
}
```

### 输入框（Inputs）

```css
.input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 16px;
  color: #333333;
  border: 1px solid #D9D9D9;
  border-radius: 4px;
  transition: border-color 0.2s;
}

.input:focus {
  outline: none;
  border-color: #B88E2F;
}

.input::placeholder {
  color: #9F9F9F;
}

.input:disabled {
  background-color: #F5F5F5;
  cursor: not-allowed;
}

/* 错误状态 */
.inputError {
  border-color: #F44336;
}
```

### 卡片（Cards）

```css
.card {
  background-color: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
```

### 链接（Links）

```css
.link {
  color: #000000;
  text-decoration: none;
  transition: color 0.2s;
}

.link:hover {
  color: #B88E2F;
}

.link:active {
  color: #967024;
}
```

## 图标系统

### 图标尺寸

```css
--icon-sm: 16px;
--icon-md: 24px;
--icon-lg: 32px;
--icon-xl: 48px;
```

### 图标使用规范

- 使用 SVG 格式图标
- 统一的图标风格（线性或填充）
- 适当的图标尺寸
- 提供替代文本

```css
.icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}
```

## 动画和过渡

### 过渡时长

```css
--transition-fast: 0.15s;
--transition-base: 0.2s;
--transition-slow: 0.3s;
```

### 缓动函数

```css
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

### 使用示例

```css
.element {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 或使用变量 */
.element {
  transition: all var(--transition-base) var(--ease-in-out);
}
```

## Z-index 层级

```css
--z-base: 0;
--z-dropdown: 100;
--z-sticky: 200;
--z-fixed: 300;
--z-modal-backdrop: 400;
--z-modal: 500;
--z-popover: 600;
--z-tooltip: 700;
```

**使用规范**：
- 基础内容：0
- 下拉菜单：100
- 固定导航：200
- 固定元素：300
- 模态遮罩：400
- 模态框：500
- 弹出框：600
- 提示框：700

## 可访问性规范

### 色彩对比度

- 正文文本：至少 4.5:1（WCAG AA）
- 大文本（18px+）：至少 3:1（WCAG AA）
- 图标和图形：至少 3:1（WCAG AA）

### 焦点状态

```css
.interactive:focus {
  outline: 2px solid #B88E2F;
  outline-offset: 2px;
}

/* 或使用阴影 */
.button:focus {
  box-shadow: 0 0 0 3px rgba(184, 142, 47, 0.3);
}
```

### 触摸目标尺寸

- 最小尺寸：44x44px（移动端）
- 建议尺寸：48x48px
- 元素间距：至少 8px

## 设计令牌（Design Tokens）

完整的设计令牌文件示例：

```css
/* styles/tokens.css */
:root {
  /* Colors */
  --color-primary: #B88E2F;
  --color-primary-hover: #967024;
  --color-light-bg: #F9F1E7;
  --color-feature-bg: #FAF3EA;
  
  /* Typography */
  --font-family: 'Poppins', sans-serif;
  --font-size-base: 16px;
  --font-weight-regular: 400;
  --line-height-normal: 1.5;
  
  /* Spacing */
  --spacing-4: 1rem;
  --spacing-8: 2rem;
  
  /* Border Radius */
  --border-radius-md: 8px;
  
  /* Shadows */
  --shadow-md: 0 2px 4px rgba(0, 0, 0, 0.05);
  
  /* Transitions */
  --transition-base: 0.2s;
  
  /* Breakpoints */
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
}
```

## 使用示例

### 完整的组件样式

```css
/* ProductCard.module.css */
.card {
  /* 布局 */
  display: flex;
  flex-direction: column;
  
  /* 间距 */
  padding: var(--spacing-4);
  gap: var(--spacing-4);
  
  /* 外观 */
  background-color: var(--color-white);
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-md);
  
  /* 过渡 */
  transition: box-shadow var(--transition-base);
}

.card:hover {
  box-shadow: var(--shadow-lg);
}

.title {
  /* 排版 */
  font-family: var(--font-family);
  font-size: var(--font-size-h5);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-tight);
  color: var(--color-text-primary);
  
  /* 间距 */
  margin: 0 0 var(--spacing-2);
}

.price {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}
```

---

**上一篇**: [组件文档](./03-components/common.md)  
**下一篇**: [开发指南](./05-development.md)
