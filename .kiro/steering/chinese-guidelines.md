# 中文交流指南

## 语言要求

当用户使用中文与你交流时，你必须：

- **始终使用中文回复**
- **生成的所有文档使用中文**（包括 spec、steering、README 等）
- **代码注释使用中文**
- **提交信息使用中文**
- **保持专业、友好的语气**

## 文档生成规范

### Spec 文档

当生成 spec 文档时：
- 标题和章节使用中文
- 需求描述使用中文
- 设计说明使用中文
- 任务列表使用中文
- 代码示例可以保留英文变量名和注释（根据项目规范）

### Steering 文件

当生成 steering 文件时：
- 使用清晰的中文标题和说明
- 保持与现有 steering 文件相同的结构
- 技术术语可以保留英文（如 React、TypeScript）
- 配置和命令保持原样

### 代码注释

- 组件说明使用中文
- 函数和方法的 JSDoc 注释使用中文
- 复杂逻辑的行内注释使用中文
- 类型定义的说明使用中文

## 示例

### 好的中文注释示例

```typescript
/**
 * 产品卡片组件
 * @param product - 产品数据对象
 * @param onAddToCart - 添加到购物车的回调函数
 */
export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  // 计算折扣后的价格
  const discountedPrice = useMemo(() => {
    return product.discount 
      ? product.price * (1 - product.discount / 100)
      : product.price;
  }, [product.price, product.discount]);

  return (
    // 组件实现...
  );
}
```

### 好的提交信息示例

```
feat: 添加产品详情页面

- 实现产品图片轮播
- 添加尺寸和颜色选择器
- 集成购物车功能
```

## 术语对照

保持技术术语的一致性：

- Component → 组件
- Props → 属性
- State → 状态
- Hook → 钩子
- Router → 路由
- Page → 页面
- Layout → 布局
- Form → 表单
- Validation → 验证
- API → API（保持英文）
- Responsive → 响应式
- Accessibility → 可访问性
- Performance → 性能
- Testing → 测试
- Build → 构建
- Deploy → 部署

## 注意事项

- 保持代码变量名使用英文（遵循行业标准）
- 文件名使用英文（避免编码问题）
- Git 分支名可以使用英文
- 包名和依赖名保持英文
- 配置文件内容保持原有格式
