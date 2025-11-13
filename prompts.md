# 如何制作 Forniro 网站

## 前提条件

- Chrome DevTools MCP
- Figma MCP (官网的)
- Figma Desktop

## Step 1: 初始化项目

```
帮我在当前目录下初始化一个 React 项目，使用 TypeScript 语言
```

## Step 2: 完成 Landing Page 主页


```
我需要通过Figma 生成一个前端的landing page, 我本地已经安装了 Figma Desktop 和 Figma MCP，可以使用 chrome devtools 来做验证。帮我写一段提示词，需要通过 spec-driven-development 来生成。帮我先生成启动 spec-driven development 的提示词，如果有不清晰的问题，请主动问我。最后给我一段提示词
```

Kiro 回复
```
需要确认的问题：
Figma 设计文件：

你已经有设计好的 Figma landing page 了吗？
如果有，能提供 Figma 文件的 URL 或 node ID 吗？
如果没有，需要我帮你先设计一个基本的 landing page 结构吗？
Landing Page 的功能需求：

这个 landing page 需要包含哪些主要部分？（比如：hero section、产品展示、特性介绍、footer 等）
需要响应式设计吗？
需要交互功能吗？（比如：轮播图、动画效果等）
技术细节：

需要使用特定的 UI 组件库吗？（比如：Tailwind CSS、Material-UI 等）
还是直接用纯 CSS/CSS Modules？
Chrome DevTools 验证：

你是想在开发过程中用 Chrome DevTools 验证实现效果吗？
还是需要对比 Figma 设计和实际实现的差异？
请先回答这些问题，我会根据你的回答生成一个完整、精确的 spec-driven development 启动提示词。
```


我的输入
```
1. 已经有了，可以通过 Figma MCP 来获取
2. 可以自己通过Figma 看
3. 看 Fgima
4. 两个都要
```

Kiro 输出
```
我需要基于 Figma 设计实现一个 Furniro 电商平台的 landing page。请使用 spec-driven development 流程来完成这个功能。

### 项目背景
- 项目：Furniro 家具电商平台
- 技术栈：React 19.2 + TypeScript 5.9 + Vite 7.2
- 设计源：Figma Desktop（已安装 Figma MCP）
- 验证方式：Chrome DevTools

### 任务要求

1. **获取设计**：
   - 使用 Figma MCP 工具获取当前选中的 Figma 节点设计
   - 提取设计中的所有组件、样式、布局信息
   - 获取设计截图用于对比验证

2. **分析设计**：
   - 识别 landing page 的所有 sections（hero、features、products、footer 等）
   - 分析响应式布局需求
   - 确定交互功能和动画效果
   - 提取设计系统（颜色、字体、间距等）

3. **实现要求**：
   - 严格按照 Figma 设计还原 UI
   - 使用 TypeScript 确保类型安全
   - 组件化开发，保持代码可维护性
   - 实现响应式设计
   - 优化性能和加载速度

4. **验证流程**：
   - 开发过程中使用 Chrome DevTools 实时验证
   - 对比 Figma 设计稿和实际实现的视觉差异
   - 验证响应式布局在不同屏幕尺寸下的表现
   - 检查交互功能和动画效果

### Spec 流程
请按照以下步骤创建 spec：
1. 创建 requirements.md - 定义功能需求和验收标准
2. 创建 design.md - 设计技术方案和组件架构
3. 创建 tasks.md - 分解实现任务
4. 逐步实现并验证

请开始执行 spec-driven development 流程。
```



## Step 3: 完成 Shop 页面

```
通过 Figma 来生成这个网站的 Shop 模块。如果有不清楚的地方，请你向我主动提问。

### 任务要求

1. **获取设计**：
   - 使用 Figma MCP 工具获取当前选中的 Figma 节点设计
   - 提取设计中的所有组件、样式、布局信息
   - 获取设计截图用于对比验证

2. **分析设计**：
   - 识别 landing page 的所有 sections（hero、features、products、footer 等）
   - 分析响应式布局需求
   - 确定交互功能和动画效果
   - 提取设计系统（颜色、字体、间距等）

3. **实现要求**：
   - 严格按照 Figma 设计还原 UI
   - 使用 TypeScript 确保类型安全
   - 组件化开发，保持代码可维护性
   - 实现响应式设计
   - 优化性能和加载速度

4. **验证流程**：
   - 开发过程中使用 Chrome DevTools 实时验证
   - 对比 Figma 设计稿和实际实现的视觉差异
   - 验证响应式布局在不同屏幕尺寸下的表现
   - 检查交互功能和动画效果

5. **工具**：
   - Figma MCP
   - Chrome DevTools
```

## Step 4. 完成 Contact 页面

```
通过 Figma 来生成这个网站的 Contact 模块。如果有不清楚的地方，请你向我主动提问。

### 任务要求

1. **获取设计**：
   - 使用 Figma MCP 工具获取当前选中的 Figma 节点设计
   - 提取设计中的所有组件、样式、布局信息
   - 获取设计截图用于对比验证

2. **分析设计**：
   - 识别 landing page 的所有 sections（hero、features、products、footer 等）
   - 分析响应式布局需求
   - 确定交互功能和动画效果
   - 提取设计系统（颜色、字体、间距等）

3. **实现要求**：
   - 严格按照 Figma 设计还原 UI
   - 使用 TypeScript 确保类型安全
   - 组件化开发，保持代码可维护性
   - 实现响应式设计
   - 优化性能和加载速度

4. **验证流程**：
   - 开发过程中使用 Chrome DevTools 实时验证
   - 对比 Figma 设计稿和实际实现的视觉差异
   - 验证响应式布局在不同屏幕尺寸下的表现
   - 检查交互功能和动画效果

5. **工具**：
   - Figma MCP
   - Chrome DevTools
```

