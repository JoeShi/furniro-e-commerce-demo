# 实现计划

- [x] 1. 创建类型定义和常量
  - 在 `src/types/index.ts` 中添加 Shop 页面相关的类型定义（SortOption、ViewMode、Breadcrumb、Feature 等）
  - 创建 `src/constants/features.ts` 文件，定义四个特色服务的数据
  - _需求: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 2. 实现 FeatureCard 组件
  - 创建 `src/components/FeatureCard/FeatureCard.tsx` 组件
  - 创建 `src/components/FeatureCard/FeatureCard.module.css` 样式文件
  - 实现图标、标题和描述的布局（水平排列，间距 10px）
  - 使用 Poppins SemiBold 25px 字体显示标题（颜色 #242424）
  - 使用 Poppins Medium 20px 字体显示描述（颜色 #898989）
  - 创建 `src/components/FeatureCard/index.ts` 导出文件
  - _需求: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 3. 实现 FeatureSection 组件
  - 创建 `src/components/FeatureSection/FeatureSection.tsx` 组件
  - 创建 `src/components/FeatureSection/FeatureSection.module.css` 样式文件
  - 使用 features 常量数据渲染四个 FeatureCard 组件
  - 实现水平布局，背景色 #FAF3EA，垂直内边距 100px
  - 实现响应式布局：< 640px 时显示 2x2 网格
  - 创建 `src/components/FeatureSection/index.ts` 导出文件
  - _需求: 5.1, 5.6, 6.5_

- [x] 4. 实现 PageBanner 组件
  - 创建 `src/components/PageBanner/PageBanner.tsx` 组件
  - 创建 `src/components/PageBanner/PageBanner.module.css` 样式文件
  - 实现背景图片层（50% 不透明度，3px 模糊效果）
  - 实现页面标题显示（Poppins Medium 48px）
  - 实现面包屑导航（Home > Shop，带箭头图标）
  - 面包屑中的 Home 链接可点击，Shop 为当前页不可点击
  - 创建 `src/components/PageBanner/index.ts` 导出文件
  - _需求: 2.1, 2.2, 2.3, 2.4_

- [x] 5. 实现 Pagination 组件
  - 创建 `src/components/Pagination/Pagination.tsx` 组件
  - 创建 `src/components/Pagination/Pagination.module.css` 样式文件
  - 实现页码按钮（60px × 60px）和 Next 按钮（98px × 60px）
  - 当前页使用金色背景 #B88E2F，其他页使用 #F9F1E7
  - 实现页面切换事件处理
  - 最后一页时禁用 Next 按钮
  - 创建 `src/components/Pagination/index.ts` 导出文件
  - _需求: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [x] 6. 实现 FilterBar 组件
  - 创建 `src/components/FilterBar/FilterBar.tsx` 组件
  - 创建 `src/components/FilterBar/FilterBar.module.css` 样式文件
  - 实现筛选按钮（图标 + "Filter" 文本）
  - 实现视图切换按钮（网格和列表图标）
  - 实现结果计数器（"Showing 1–16 of 32 results" 格式）
  - 实现显示数量选择器（默认值 16）
  - 实现排序选择器（默认值 "Default"）
  - 背景色 #F9F1E7，高度 100px
  - 实现响应式布局：< 768px 时垂直堆叠控件
  - 创建 `src/components/FilterBar/index.ts` 导出文件
  - _需求: 3.1, 3.2, 3.3, 3.4, 3.5, 6.4_

- [x] 7. 实现 ProductGrid 组件
  - 创建 `src/components/ProductGrid/ProductGrid.tsx` 组件
  - 创建 `src/components/ProductGrid/ProductGrid.module.css` 样式文件
  - 实现网格视图布局（4 列，间距 32px）
  - 实现列表视图布局（1 列，完整信息显示）
  - 复用现有的 ProductCard 组件
  - 实现响应式布局：
    - < 1024px: 3 列
    - < 768px: 2 列
    - < 640px: 1 列
  - 创建 `src/components/ProductGrid/index.ts` 导出文件
  - _需求: 1.1, 1.2, 3.7, 3.8, 6.1, 6.2, 6.3_

- [x] 8. 实现 ShopPage 主页面组件
  - 创建 `src/pages/ShopPage.tsx` 组件
  - 创建 `src/pages/ShopPage.module.css` 样式文件
  - 实现状态管理（产品列表、当前页、每页数量、排序选项、视图模式）
  - 实现筛选逻辑（根据筛选条件过滤产品）
  - 实现排序逻辑（default、price-asc、price-desc、name-asc、name-desc）
  - 实现分页逻辑（计算当前页显示的产品）
  - 组装所有子组件：Header、PageBanner、FilterBar、ProductGrid、Pagination、FeatureSection、Footer
  - _需求: 1.1, 1.5, 3.6, 4.4, 4.5, 7.1, 7.2, 7.3, 7.4_

- [x] 9. 下载和配置 Figma 资源
  - 从 Figma MCP 提供的 localhost URL 下载所有图标和图片
  - 将资源保存到 `public/assets/icons/` 和 `public/assets/images/` 目录
  - 更新 `src/assets/images.ts` 文件，添加 Shop 页面相关的图片导出
  - 包括：背景图片、筛选图标、视图切换图标、箭头图标、特色服务图标
  - _需求: 2.3, 3.1, 3.2, 5.2, 5.3, 5.4, 5.5_

- [x] 10. 集成路由和更新 App 组件
  - 在 `src/App.tsx` 中添加 ShopPage 的路由配置（如果使用路由）
  - 或者创建简单的页面切换逻辑
  - 确保 Header 组件中的 "Shop" 链接指向正确的路由
  - _需求: 2.4, 7.1, 7.2_

- [x] 11. 实现产品悬停交互效果
  - 更新 ProductCard 组件（如果需要）以支持悬停覆盖层
  - 在覆盖层中添加操作按钮（添加到购物车、查看详情等）
  - 实现平滑的过渡动画
  - _需求: 1.5_

- [x] 12. 实现筛选面板功能
  - 创建 `src/components/FilterPanel/FilterPanel.tsx` 组件
  - 创建 `src/components/FilterPanel/FilterPanel.module.css` 样式文件
  - 实现类别筛选选项
  - 实现价格范围筛选选项
  - 实现筛选面板的打开/关闭动画
  - 在 ShopPage 中集成筛选面板
  - 创建 `src/components/FilterPanel/index.ts` 导出文件
  - _需求: 3.6_

- [x] 13. 编写组件测试
- [x] 13.1 为 FeatureCard 组件编写单元测试
  - 测试组件正确渲染图标、标题和描述
  - 测试样式类正确应用
  - _需求: 5.1_

- [x] 13.2 为 FeatureSection 组件编写单元测试
  - 测试四个特色卡片正确渲染
  - 测试响应式布局
  - _需求: 5.1, 6.5_

- [x] 13.3 为 PageBanner 组件编写单元测试
  - 测试标题和面包屑正确显示
  - 测试面包屑链接功能
  - 测试背景图片正确渲染
  - _需求: 2.1, 2.2, 2.3, 2.4_

- [x] 13.4 为 Pagination 组件编写单元测试
  - 测试页码按钮正确生成
  - 测试当前页高亮显示
  - 测试页面切换功能
  - 测试 Next 按钮在最后一页时禁用
  - _需求: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6_

- [x] 13.5 为 FilterBar 组件编写单元测试
  - 测试所有控件正确渲染
  - 测试事件处理器正确触发
  - 测试结果计数器显示正确
  - 测试响应式布局
  - _需求: 3.1, 3.2, 3.3, 3.4, 3.5, 6.4_

- [x] 13.6 为 ProductGrid 组件编写单元测试
  - 测试网格和列表视图正确切换
  - 测试响应式布局
  - 测试产品卡片正确渲染
  - _需求: 1.1, 3.7, 3.8, 6.1, 6.2, 6.3_

- [x] 13.7 为 ShopPage 组件编写集成测试
  - 测试所有子组件正确渲染
  - 测试筛选和排序功能
  - 测试分页功能
  - 测试视图切换功能
  - _需求: 1.1, 3.6, 4.4, 4.5_

- [x] 13.8 为 FilterPanel 组件编写单元测试
  - 测试筛选选项正确渲染
  - 测试筛选逻辑正确执行
  - 测试面板打开/关闭动画
  - _需求: 3.6_
