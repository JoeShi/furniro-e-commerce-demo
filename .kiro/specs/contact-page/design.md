# 设计文档

## 概述

联系页面是 Furniro 电商应用中的独立页面，为用户提供多种沟通渠道。该页面遵循已建立的设计系统，复用现有组件（Header、Footer、PageBanner、FeatureSection），同时引入联系功能特定的新组件（ContactInfo、ContactForm）。

实现将使用 React 19.2 和 TypeScript 5.9，CSS Modules 用于样式，基于哈希的路由用于导航。页面将完全响应式，并包含客户端表单验证，无需后端集成。

## 架构

### 组件层次结构

```
ContactPage (页面组件)
├── Header (共享组件 - 复用)
├── PageBanner (共享组件 - 复用)
│   ├── 背景图
│   ├── Logo
│   ├── 标题
│   └── 面包屑
├── ContactContent (新容器组件)
│   ├── ContactInfo (新组件)
│   │   ├── 地址部分
│   │   ├── 电话部分
│   │   └── 工作时间部分
│   └── ContactForm (新组件)
│       ├── 表单字段（姓名）
│       ├── 表单字段（邮箱）
│       ├── 表单字段（主题）
│       ├── 表单字段（消息）
│       ├── 提交按钮
│       └── 表单消息（成功/错误）
├── FeatureSection (共享组件 - 复用)
└── Footer (共享组件 - 复用)
```

### 路由集成

联系页面将集成到 `App.tsx` 中现有的基于哈希的路由系统：

```typescript
// 添加到 App.tsx 路由逻辑
case '#contact':
  return <ContactPage />;
```

Header 和 Footer 组件需要更新，通过添加 `href="#contact"` 属性使"Contact"链接功能化。

## 组件和接口

### 1. ContactPage 组件

**目的**: 主页面组件，编排所有联系相关部分的布局和组合。

**Props**: 无（页面级组件）

**State**: 无（无状态容器）

**文件结构**:
- `src/pages/ContactPage.tsx`
- `src/pages/ContactPage.module.css`
- `src/pages/ContactPage.test.tsx`

**主要职责**:
- 渲染具有适当间距的页面布局
- 组合 Header、PageBanner、ContactContent、FeatureSection 和 Footer
- 确保与其他页面的样式一致性

### 2. ContactContent 组件

**目的**: 容器组件，管理联系信息和表单的两列布局。

**Props**: 无

**State**: 无

**文件结构**:
- `src/components/ContactContent/ContactContent.tsx`
- `src/components/ContactContent/ContactContent.module.css`
- `src/components/ContactContent/ContactContent.test.tsx`
- `src/components/ContactContent/index.ts`

**布局**:
- 桌面端（≥1024px）：两列布局，ContactInfo（393px）在左，ContactForm（635px）在右
- 平板端（768px-1023px）：堆叠布局，ContactInfo 在 ContactForm 上方
- 移动端（<768px）：单列全宽布局

### 3. ContactInfo 组件

**目的**: 显示企业联系信息，包括地址、电话号码和工作时间。

**Props**: 无（使用静态数据）

**State**: 无

**文件结构**:
- `src/components/ContactInfo/ContactInfo.tsx`
- `src/components/ContactInfo/ContactInfo.module.css`
- `src/components/ContactInfo/ContactInfo.test.tsx`
- `src/components/ContactInfo/index.ts`

**数据结构**:
```typescript
interface ContactInfoData {
  address: {
    icon: string;
    title: string;
    content: string;
  };
  phone: {
    icon: string;
    title: string;
    mobile: string;
    hotline: string;
  };
  workingTime: {
    icon: string;
    title: string;
    weekday: string;
    weekend: string;
  };
}
```

**样式**:
- 背景：白色
- 宽度：393px（桌面端）
- 高度：537px
- 章节标题：Poppins Medium，24px，#000000
- 内容文本：Poppins Regular，16px，#000000
- 图标：30px × 30px（电话），23px × 23px（时钟），位置图标来自 Figma

### 4. ContactForm 组件

**目的**: 用户提交联系消息的交互式表单，带验证功能。

**Props**: 无

**State**:
```typescript
interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface FormStatus {
  type: 'success' | 'error' | null;
  message: string;
}
```

**文件结构**:
- `src/components/ContactForm/ContactForm.tsx`
- `src/components/ContactForm/ContactForm.module.css`
- `src/components/ContactForm/ContactForm.test.tsx`
- `src/components/ContactForm/index.ts`

**表单字段**:
1. **姓名字段**:
   - 类型：text
   - 必填：是
   - 验证：最少 2 个字符
   - 占位符："Abc"

2. **邮箱字段**:
   - 类型：email
   - 必填：是
   - 验证：有效邮箱格式（正则：`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`）
   - 占位符："Abc@def.com"

3. **主题字段**:
   - 类型：text
   - 必填：否
   - 占位符："This is an optional"

4. **消息字段**:
   - 类型：textarea
   - 必填：是
   - 验证：最少 10 个字符
   - 占位符："Hi! i'd like to ask about"
   - 行数：5

**样式**:
- 背景：白色
- 宽度：635px（桌面端）
- 输入字段：
  - 高度：75px（文本输入），120px（文本区域）
  - 边框：1px 实线 #9F9F9F
  - 边框圆角：10px
  - 内边距：20px 30px
  - 字体：Poppins Regular，16px
- 标签：Poppins Medium，16px，#000000
- 提交按钮：
  - 宽度：237px
  - 高度：55px
  - 背景：#B88E2F
  - 颜色：白色
  - 边框圆角：5px
  - 字体：Poppins Regular，16px

**验证逻辑**:
```typescript
const validateForm = (formData: FormState): FormErrors => {
  const errors: FormErrors = {};
  
  if (!formData.name.trim()) {
    errors.name = 'Name is required';
  } else if (formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!formData.message.trim()) {
    errors.message = 'Message is required';
  } else if (formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return errors;
};
```

**表单提交流程**:
1. 用户填写表单字段
2. 用户点击提交按钮
3. 表单验证所有字段
4. 如果验证失败：在相应字段下方显示错误消息
5. 如果验证通过：
   - 显示成功消息："Thank you for contacting us! We'll get back to you soon."
   - 清除所有表单字段
   - 5 秒后自动隐藏成功消息
   - 将表单数据记录到控制台（用于开发）

### 5. PageBanner 更新

现有的 PageBanner 组件将使用以下 props 复用：

```typescript
<PageBanner
  title="Contact"
  breadcrumbs={[
    { label: 'Home', href: '#home' },
    { label: 'Contact', href: '#contact' }
  ]}
  backgroundImage="/assets/images/contact-banner.jpg"
/>
```

## 数据模型

### 联系信息数据

存储在 `src/constants/contact.ts` 中的静态数据：

```typescript
export const CONTACT_INFO = {
  address: {
    title: 'Address',
    content: '236 5th SE Avenue, New York NY10000, United States',
    icon: '/assets/icons/location.svg'
  },
  phone: {
    title: 'Phone',
    mobile: '+(84) 546-6789',
    hotline: '+(84) 456-6789',
    icon: '/assets/icons/phone.svg'
  },
  workingTime: {
    title: 'Working Time',
    weekday: 'Monday-Friday: 9:00 - 22:00',
    weekend: 'Saturday-Sunday: 9:00 - 21:00',
    icon: '/assets/icons/clock.svg'
  }
} as const;
```

### 表单数据类型

存储在 `src/types/index.ts` 中的类型：

```typescript
/**
 * 联系表单字段数据
 */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * 联系表单验证错误
 */
export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * 联系表单提交状态
 */
export interface ContactFormStatus {
  type: 'success' | 'error' | null;
  message: string;
}
```

## 错误处理

### 表单验证错误

**显示策略**:
- 在相应输入字段下方显示错误消息
- 使用红色文本颜色（#DC2626）
- 显示错误图标（可选）
- 当用户开始在字段中输入时清除错误

**错误消息**:
- 姓名必填："Name is required"
- 姓名太短："Name must be at least 2 characters"
- 邮箱必填："Email is required"
- 邮箱无效："Please enter a valid email address"
- 消息必填："Message is required"
- 消息太短："Message must be at least 10 characters"

### 成功反馈

**显示策略**:
- 在表单顶部显示成功消息
- 使用绿色背景（#10B981）和白色文本
- 包含对勾图标
- 5 秒后自动消失
- 提供手动关闭按钮

**成功消息**:
"Thank you for contacting us! We'll get back to you soon."

## 测试策略

### 单元测试

**ContactInfo 组件**:
- 渲染所有联系信息部分
- 显示正确的地址文本
- 显示正确的电话号码
- 显示正确的工作时间
- 正确渲染所有图标

**ContactForm 组件**:
- 渲染所有表单字段
- 显示正确的占位符
- 提交时验证必填字段
- 验证邮箱格式
- 允许可选的主题字段
- 为无效输入显示错误消息
- 用户输入时清除错误
- 有效提交时显示成功消息
- 成功提交后清除表单
- 5 秒后自动隐藏成功消息

**ContactContent 组件**:
- 渲染 ContactInfo 和 ContactForm
- 为桌面端应用正确布局
- 为平板端应用正确布局
- 为移动端应用正确布局

**ContactPage 组件**:
- 按正确顺序渲染所有页面部分
- 包含 Header 组件
- 包含带正确 props 的 PageBanner
- 包含 ContactContent 组件
- 包含 FeatureSection 组件
- 包含 Footer 组件

### 集成测试

**导航**:
- 点击 Header 中的"Contact"导航到联系页面
- 点击 Footer 中的"Contact"导航到联系页面
- URL 哈希更新为 #contact
- 直接导航到 #contact 时页面正确渲染

**表单提交流程**:
- 使用有效数据完成表单提交
- 带验证错误的表单提交
- 用户输入时错误清除
- 成功消息显示和自动消失

### 响应式布局测试

- 桌面端布局（≥1024px）：两列布局
- 平板端布局（768px-1023px）：堆叠布局
- 移动端布局（<768px）：单列布局
- 表单字段适应容器宽度
- 文本在所有尺寸下保持可读

## 设计系统集成

### 颜色

使用现有设计令牌：
- 主色：`#B88E2F`（按钮背景、强调色）
- 灰色 1：`#3A3A3A`（标题）
- 灰色 3：`#898989`（次要文本）
- 灰色边框：`#9F9F9F`（输入边框）
- 浅色背景：`#F9F1E7`（页面横幅）
- 特性背景：`#FAF3EA`（特性区域）
- 白色：`#FFFFFF`（背景）
- 成功：`#10B981`（成功消息）
- 错误：`#DC2626`（错误消息）

### 排版

使用现有字体系统：
- 字体系列：Poppins
- 标题：Poppins SemiBold，36px（页面标题），24px（章节标题）
- 正文：Poppins Regular，16px
- 标签：Poppins Medium，16px
- 占位符：Poppins Regular，16px，#9F9F9F

### 间距

- 页面内边距：100px 垂直
- 部分间隙：联系信息和表单之间 68px
- 表单字段间隙：36px 垂直
- 输入内边距：20px 30px
- 容器最大宽度：1440px

### 断点

使用现有断点：
- 移动端：< 640px
- 平板端：640px - 1023px
- 桌面端：≥ 1024px

## 性能考虑

### 优化策略

1. **组件复用性**：复用现有的 Header、Footer、PageBanner 和 FeatureSection 组件
2. **懒加载**：如果实现代码分割，考虑懒加载联系页面组件
3. **图片优化**：为页面横幅背景使用优化的图片
4. **CSS Modules**：作用域样式防止全局 CSS 污染
5. **最小化重新渲染**：为 ContactInfo 使用 React.memo（静态内容）
6. **表单状态**：使用带防抖验证的受控组件

### 资源加载

- 横幅背景图：预加载以加快初始渲染
- 图标：使用 SVG 以获得可扩展性和小文件大小
- 字体：已全局加载（Poppins）

## 无障碍考虑

1. **表单标签**：所有表单字段都有关联的标签，带有适当的 `htmlFor` 属性
2. **错误公告**：为错误和成功消息使用 `aria-live` 区域
3. **键盘导航**：确保所有交互元素都可通过键盘访问
4. **焦点管理**：所有表单字段和按钮上的可见焦点指示器
5. **语义 HTML**：使用适当的表单元素（`<form>`、`<input>`、`<textarea>`、`<button>`）
6. **ARIA 属性**：为表单字段添加 `aria-required`、`aria-invalid`、`aria-describedby`
7. **颜色对比**：确保文本符合 WCAG AA 标准（正常文本 4.5:1）

## 实现说明

### 阶段 1：组件结构
- 创建带基本布局的 ContactPage 组件
- 在 App.tsx 中设置路由
- 更新 Header 和 Footer 的 Contact 链接

### 阶段 2：联系信息
- 创建 ContactInfo 组件
- 添加联系数据常量
- 根据 Figma 设计设置样式

### 阶段 3：联系表单
- 创建带所有字段的 ContactForm 组件
- 实现受控表单状态
- 设置表单字段和按钮样式

### 阶段 4：表单验证
- 添加验证逻辑
- 实现错误显示
- 添加成功消息处理

### 阶段 5：响应式设计
- 为平板和移动端添加响应式样式
- 在所有断点测试布局
- 调整间距和尺寸

### 阶段 6：测试
- 为所有组件编写单元测试
- 为表单流程添加集成测试
- 测试响应式布局

### 阶段 7：优化
- 添加平滑过渡
- 优化性能
- 最终无障碍审计
