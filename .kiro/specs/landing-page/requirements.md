# 需求文档

## 简介

本文档定义了 Furniro 电商平台着陆页的需求。着陆页是用户访问 Furniro 家具购物平台的主要入口点。它展示品牌形象、特色产品、房间灵感，并提供网站其他部分的导航。

## 术语表

- **着陆页（Landing Page）**: Furniro 电商网站的主入口页面
- **Hero 区域（Hero Section）**: 页面顶部的突出横幅区域，包含主要行动号召
- **产品卡片（Product Card）**: 显示产品信息的视觉组件，包括图片、名称、描述和价格
- **导航栏（Navigation Bar）**: 包含网站导航链接和用户操作图标的头部组件
- **页脚（Footer）**: 底部区域，包含公司信息、链接和新闻订阅
- **响应式设计（Responsive Design）**: 适应不同屏幕尺寸和设备的布局
- **交互元素（Interactive Element）**: 响应用户交互（悬停、点击等）的 UI 组件

## 需求

### 需求 1

**用户故事：** 作为访客，我希望在进入页面时看到视觉吸引力强的 Hero 区域，以便了解品牌的价值主张并被鼓励进一步探索。

#### 验收标准

1. WHEN 着陆页加载时 THEN 系统 SHALL 显示包含背景图片、标题文本"Discover Our New Collection"、描述文本和"BUY Now"行动号召按钮的 Hero 区域
2. WHEN Hero 区域渲染时 THEN 系统 SHALL 将内容覆盖层定位在背景图片右侧，使用奶油色背景 (#FFF3E3)
3. WHEN Hero 区域显示时 THEN 系统 SHALL 在主标题上方显示"New Arrival"标签文本
4. WHEN 用户查看 Hero 区域时 THEN 系统 SHALL 确保背景图片覆盖全宽并保持适当的宽高比
5. WHEN "BUY Now"按钮渲染时 THEN 系统 SHALL 使用主品牌色 (#B88E2F) 和白色文本进行样式设置

### 需求 2

**用户故事：** 作为访客，我希望能够浏览网站的不同部分，以便访问我需要的信息和功能。

#### 验收标准

1. WHEN 着陆页加载时 THEN 系统 SHALL 在顶部显示包含 Furniro 标志和品牌名称的导航栏
2. WHEN 导航栏渲染时 THEN 系统 SHALL 在中央显示"Home"、"Shop"、"About"和"Contact"的导航链接
3. WHEN 导航栏显示时 THEN 系统 SHALL 在右侧显示用户操作图标（账户、搜索、心愿单、购物车）
4. WHEN 用户悬停在导航链接上时 THEN 系统 SHALL 提供视觉反馈
5. WHEN 导航栏渲染时 THEN 系统 SHALL 保持白色背景并具有适当的间距和对齐

### 需求 3

**用户故事：** 作为访客，我希望浏览不同的房间类别，以便为家中特定空间找到家具灵感。

#### 验收标准

1. WHEN 浏览区域加载时 THEN 系统 SHALL 显示"Browse The Range"标题和描述文本
2. WHEN 浏览区域渲染时 THEN 系统 SHALL 显示"Dining"、"Living"和"Bedroom"三个类别卡片
3. WHEN 每个类别卡片显示时 THEN 系统 SHALL 包含代表性图片和图片下方的类别标签
4. WHEN 用户查看浏览区域时 THEN 系统 SHALL 以水平网格布局排列三个类别
5. WHEN 类别图片渲染时 THEN 系统 SHALL 应用一致的尺寸和卡片间距

### 需求 4

**用户故事：** 作为访客，我希望查看特色产品，以便发现可用的家具商品及其详细信息。

#### 验收标准

1. WHEN 产品区域加载时 THEN 系统 SHALL 显示"Our Products"标题
2. WHEN 产品区域渲染时 THEN 系统 SHALL 显示产品卡片网格（至少 8 个产品）
3. WHEN 每个产品卡片显示时 THEN 系统 SHALL 包含产品图片、名称、描述和价格
4. WHEN 产品有折扣时 THEN 系统 SHALL 显示带删除线的原价和折扣价
5. WHEN 产品有标签（New 或折扣百分比）时 THEN 系统 SHALL 在产品图片右上角显示圆形徽章
6. WHEN 用户悬停在产品卡片上时 THEN 系统 SHALL 显示包含"Add to cart"、"Share"、"Compare"和"Like"操作的覆盖层
7. WHEN 产品区域渲染时 THEN 系统 SHALL 在底部显示"Show More"按钮
8. WHEN 产品卡片显示时 THEN 系统 SHALL 以响应式网格排列（桌面端 4 列）

### 需求 5

**用户故事：** 作为访客，我希望看到房间灵感示例，以便可视化家具如何在真实环境中协同工作。

#### 验收标准

1. WHEN 灵感区域加载时 THEN 系统 SHALL 显示"50+ Beautiful rooms inspiration"标题和描述文本
2. WHEN 灵感区域渲染时 THEN 系统 SHALL 显示带导航控件的房间图片轮播
3. WHEN 主灵感图片显示时 THEN 系统 SHALL 覆盖显示房间信息，包括房间类型和标题
4. WHEN 灵感轮播渲染时 THEN 系统 SHALL 在底部显示分页指示器
5. WHEN 用户点击下一个箭头时 THEN 系统 SHALL 过渡到下一张房间灵感图片
6. WHEN 灵感区域显示时 THEN 系统 SHALL 包含"Explore More"行动号召按钮
7. WHEN 灵感区域背景渲染时 THEN 系统 SHALL 使用浅奶油色 (#FCF8F3)

### 需求 6

**用户故事：** 作为访客，我希望看到用户生成的内容，以便从其他客户那里获得真实的灵感。

#### 验收标准

1. WHEN 分享区域加载时 THEN 系统 SHALL 显示"Share your setup with"文本和"#FuniroFurniture"标签
2. WHEN 分享区域渲染时 THEN 系统 SHALL 显示用户提交的房间照片的瀑布流网格布局
3. WHEN 照片网格显示时 THEN 系统 SHALL 以不同尺寸排列图片以创造视觉趣味
4. WHEN 图片渲染时 THEN 系统 SHALL 确保瀑布流布局中的适当间距和对齐
5. WHEN 分享区域查看时 THEN 系统 SHALL 显示至少 9 张用户生成的图片

### 需求 7

**用户故事：** 作为访客，我希望访问页脚信息并订阅新闻通讯，以便保持信息更新并访问重要链接。

#### 验收标准

1. WHEN 页脚加载时 THEN 系统 SHALL 显示 Furniro 品牌名称和公司地址
2. WHEN 页脚渲染时 THEN 系统 SHALL 显示四列：品牌信息、导航链接、帮助链接和新闻订阅
3. WHEN 链接列显示时 THEN 系统 SHALL 包含"Home"、"Shop"、"About"和"Contact"链接
4. WHEN 帮助列显示时 THEN 系统 SHALL 包含"Payment Options"、"Returns"和"Privacy Policies"链接
5. WHEN 新闻订阅区域渲染时 THEN 系统 SHALL 显示带占位符文本"Enter Your Email Address"的电子邮件输入框
6. WHEN 新闻订阅区域显示时 THEN 系统 SHALL 包含"SUBSCRIBE"按钮
7. WHEN 页脚渲染时 THEN 系统 SHALL 在底部显示版权声明"2023 furino. All rights reverved"
8. WHEN 页脚查看时 THEN 系统 SHALL 使用带顶部边框的白色背景

### 需求 8

**用户故事：** 作为使用移动设备的访客，我希望着陆页能够适应我的屏幕尺寸，以便在任何设备上都有良好的浏览体验。

#### 验收标准

1. WHEN 着陆页在移动设备上查看时 THEN 系统 SHALL 将布局调整为单列格式
2. WHEN 导航栏在移动端查看时 THEN 系统 SHALL 将菜单调整为移动友好格式
3. WHEN 产品网格在移动端查看时 THEN 系统 SHALL 减少列数以适应屏幕宽度
4. WHEN Hero 区域在移动端查看时 THEN 系统 SHALL 垂直堆叠内容并调整文本大小
5. WHEN 页脚在移动端查看时 THEN 系统 SHALL 垂直堆叠页脚列

### 需求 9

**用户故事：** 作为访客，我希望交互元素提供视觉反馈，以便知道我的操作被识别。

#### 验收标准

1. WHEN 用户悬停在按钮上时 THEN 系统 SHALL 改变按钮的视觉外观
2. WHEN 用户悬停在产品卡片上时 THEN 系统 SHALL 以平滑过渡显示操作覆盖层
3. WHEN 用户悬停在导航链接上时 THEN 系统 SHALL 提供视觉反馈
4. WHEN 交互元素获得焦点时 THEN 系统 SHALL 显示适当的焦点指示器
5. WHEN 用户点击按钮时 THEN 系统 SHALL 提供即时视觉反馈

### 需求 10

**用户故事：** 作为开发者，我希望着陆页使用项目现有的技术栈，以便与代码库无缝集成。

#### 验收标准

1. WHEN 实现组件时 THEN 系统 SHALL 使用 React 19.2 和 TypeScript 5.9
2. WHEN 样式化组件时 THEN 系统 SHALL 使用 CSS 模块或内联样式（不使用 Tailwind CSS）
3. WHEN 构建应用时 THEN 系统 SHALL 使用 Vite 7.2 作为构建工具
4. WHEN 编写代码时 THEN 系统 SHALL 遵循 TypeScript 严格模式和 ESLint 规则
5. WHEN 组织文件时 THEN 系统 SHALL 遵循项目现有的目录结构约定

### 需求 11

**用户故事：** 作为开发者，我希望从 Figma 设计中自动下载所有图片资源，以便在本地项目中使用这些资源。

#### 验收标准

1. WHEN 实现着陆页时 THEN 系统 SHALL 从 Figma MCP 提供的 localhost 服务器下载所有图片资源
2. WHEN 下载图片时 THEN 系统 SHALL 将图片保存到项目的 public/assets 或 src/assets 目录
3. WHEN 保存图片时 THEN 系统 SHALL 保持原始文件名或使用有意义的命名约定
4. WHEN 图片下载完成后 THEN 系统 SHALL 更新组件代码以引用本地图片路径而非 localhost URL
5. WHEN 处理 SVG 图标时 THEN 系统 SHALL 将它们保存为独立的 SVG 文件以便复用
