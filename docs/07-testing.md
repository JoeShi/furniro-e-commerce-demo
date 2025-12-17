# 测试指南

本文档提供 Furniro 项目的完整测试指南，包括测试策略、工具使用、编写测试和最佳实践。

## 测试策略

### 测试金字塔

```
        /\
       /  \    E2E 测试 (少量)
      /____\
     /      \   集成测试 (中量)
    /________\
   /          \  单元测试 (大量)
  /____________\
```

**测试分布**：
- 70% 单元测试
- 20% 集成测试
- 10% E2E 测试

### 测试原则

1. **测试用户行为，而非实现细节**
2. **保持测试简单和可维护**
3. **测试应该快速运行**
4. **测试应该独立且可重复**
5. **测试失败时应提供清晰的错误信息**

## 测试工具

### Vitest 4.0

快速的单元测试框架，与 Vite 原生集成。

**特性**：
- 与 Vite 共享配置
- 兼容 Jest API
- 快速的测试执行
- 智能 watch 模式
- 内置代码覆盖率

**配置文件** (`vitest.config.ts`):
```typescript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: true,
  },
});
```

### Testing Library

React 组件测试工具集。

**核心库**：
- `@testing-library/react` - React 组件测试
- `@testing-library/jest-dom` - 自定义匹配器
- `@testing-library/user-event` - 用户交互模拟

**测试设置** (`src/test/setup.ts`):
```typescript
import '@testing-library/jest-dom';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// 每个测试后清理
afterEach(() => {
  cleanup();
});
```

### jsdom 27.1

在 Node.js 中模拟浏览器 DOM 环境。

### fast-check 4.3

属性测试库，用于生成随机测试数据。

## 运行测试

### 命令行

```bash
# Watch 模式运行测试
npm test
# 或
npm run test

# 运行一次测试（CI 模式）
npm run test:run

# 使用 UI 界面运行测试
npm run test:ui

# 运行特定文件的测试
npm test -- ProductCard.test.tsx

# 运行匹配模式的测试
npm test -- --grep "ProductCard"

# 生成覆盖率报告
npm test -- --coverage
```

### Watch 模式快捷键

在 watch 模式下可用的快捷键：

- `a` - 运行所有测试
- `f` - 只运行失败的测试
- `t` - 按测试名称过滤
- `p` - 按文件名过滤
- `q` - 退出

## 单元测试

### 组件渲染测试

测试组件是否正确渲染：

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    image: '/test.jpg'
  };

  it('应该渲染产品名称', () => {
    render(<ProductCard {...mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('应该渲染产品描述', () => {
    render(<ProductCard {...mockProduct} />);
    
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('应该渲染产品价格', () => {
    render(<ProductCard {...mockProduct} />);
    
    expect(screen.getByText(/100/)).toBeInTheDocument();
  });

  it('应该渲染产品图片', () => {
    render(<ProductCard {...mockProduct} />);
    
    const image = screen.getByAltText('Test Product');
    expect(image).toHaveAttribute('src', '/test.jpg');
  });
});
```

### Props 测试

测试组件对不同 props 的响应：

```typescript
describe('ProductCard props', () => {
  it('应该显示折扣标签', () => {
    render(
      <ProductCard
        {...mockProduct}
        label={{ type: 'discount', value: '-30%' }}
      />
    );
    
    expect(screen.getByText('-30%')).toBeInTheDocument();
  });

  it('应该显示新品标签', () => {
    render(
      <ProductCard
        {...mockProduct}
        label={{ type: 'new' }}
      />
    );
    
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('应该显示原价', () => {
    render(
      <ProductCard
        {...mockProduct}
        originalPrice={150}
      />
    );
    
    expect(screen.getByText(/150/)).toBeInTheDocument();
  });

  it('应该接受自定义 className', () => {
    const { container } = render(
      <ProductCard {...mockProduct} className="custom" />
    );
    
    expect(container.firstChild).toHaveClass('custom');
  });
});
```

### 用户交互测试

测试用户交互和事件处理：

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterBar } from './FilterBar';

describe('FilterBar 交互', () => {
  const mockOnFilterClick = vi.fn();
  const mockOnViewChange = vi.fn();
  const mockOnSortChange = vi.fn();

  it('应该触发筛选按钮点击', async () => {
    const user = userEvent.setup();
    
    render(
      <FilterBar
        onFilterClick={mockOnFilterClick}
        onViewChange={mockOnViewChange}
        onSortChange={mockOnSortChange}
        currentView="grid"
        productsPerPage={16}
        sortBy="default"
        totalResults={32}
        currentStart={1}
        currentEnd={16}
      />
    );
    
    const filterButton = screen.getByRole('button', { name: /筛选/i });
    await user.click(filterButton);
    
    expect(mockOnFilterClick).toHaveBeenCalledTimes(1);
  });

  it('应该切换视图模式', async () => {
    const user = userEvent.setup();
    
    render(<FilterBar {...defaultProps} />);
    
    const listButton = screen.getByLabelText(/列表视图/i);
    await user.click(listButton);
    
    expect(mockOnViewChange).toHaveBeenCalledWith('list');
  });

  it('应该改变排序选项', async () => {
    const user = userEvent.setup();
    
    render(<FilterBar {...defaultProps} />);
    
    const sortSelect = screen.getByLabelText(/排序/i);
    await user.selectOptions(sortSelect, 'price-asc');
    
    expect(mockOnSortChange).toHaveBeenCalledWith('price-asc');
  });
});
```

### 状态测试

测试组件状态变化：

```typescript
describe('ContactForm 状态', () => {
  it('应该更新表单字段', async () => {
    const user = userEvent.setup();
    
    render(<ContactForm />);
    
    const nameInput = screen.getByLabelText(/Your name/i);
    await user.type(nameInput, 'John Doe');
    
    expect(nameInput).toHaveValue('John Doe');
  });

  it('应该显示验证错误', async () => {
    const user = userEvent.setup();
    
    render(<ContactForm />);
    
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await user.click(submitButton);
    
    expect(await screen.findByText(/姓名至少需要 2 个字符/i))
      .toBeInTheDocument();
  });

  it('应该在输入时清除错误', async () => {
    const user = userEvent.setup();
    
    render(<ContactForm />);
    
    // 触发验证错误
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await user.click(submitButton);
    
    // 等待错误出现
    expect(await screen.findByText(/姓名至少需要 2 个字符/i))
      .toBeInTheDocument();
    
    // 输入内容
    const nameInput = screen.getByLabelText(/Your name/i);
    await user.type(nameInput, 'John');
    
    // 错误应该消失
    expect(screen.queryByText(/姓名至少需要 2 个字符/i))
      .not.toBeInTheDocument();
  });
});
```

## 集成测试

### 页面级测试

测试页面组件的整体功能：

```typescript
describe('ShopPage 集成测试', () => {
  it('应该渲染完整的商店页面', () => {
    render(<ShopPage />);
    
    // 验证页面横幅
    expect(screen.getByText('Shop')).toBeInTheDocument();
    
    // 验证筛选栏
    expect(screen.getByRole('button', { name: /筛选/i }))
      .toBeInTheDocument();
    
    // 验证产品网格
    expect(screen.getAllByRole('article').length).toBeGreaterThan(0);
    
    // 验证分页
    expect(screen.getByLabelText(/分页导航/i)).toBeInTheDocument();
  });

  it('应该支持产品筛选和排序', async () => {
    const user = userEvent.setup();
    
    render(<ShopPage />);
    
    // 改变排序
    const sortSelect = screen.getByLabelText(/排序/i);
    await user.selectOptions(sortSelect, 'price-asc');
    
    // 验证产品按价格排序
    const prices = screen.getAllByText(/Rp/).map(el => 
      parseInt(el.textContent!.replace(/\D/g, ''))
    );
    
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('应该支持分页导航', async () => {
    const user = userEvent.setup();
    
    render(<ShopPage />);
    
    // 获取第一页的第一个产品
    const firstProduct = screen.getAllByRole('article')[0];
    const firstProductName = firstProduct.textContent;
    
    // 点击第二页
    const page2Button = screen.getByLabelText(/第 2 页/i);
    await user.click(page2Button);
    
    // 第一个产品应该不同
    const newFirstProduct = screen.getAllByRole('article')[0];
    expect(newFirstProduct.textContent).not.toBe(firstProductName);
  });
});
```

### 组件交互测试

测试多个组件之间的交互：

```typescript
describe('联系页面交互', () => {
  it('应该提交表单并显示成功消息', async () => {
    const user = userEvent.setup();
    
    render(<ContactPage />);
    
    // 填写表单
    await user.type(
      screen.getByLabelText(/Your name/i),
      'John Doe'
    );
    await user.type(
      screen.getByLabelText(/Email address/i),
      'john@example.com'
    );
    await user.type(
      screen.getByLabelText(/Message/i),
      'This is a test message for the contact form'
    );
    
    // 提交表单
    await user.click(screen.getByRole('button', { name: /Submit/i }));
    
    // 验证成功消息
    expect(await screen.findByText(/感谢您的留言/i))
      .toBeInTheDocument();
    
    // 验证表单已重置
    expect(screen.getByLabelText(/Your name/i)).toHaveValue('');
  });
});
```

## 测试工具函数

### 测试工具库

创建测试工具函数简化测试编写：

```typescript
// src/test/utils.tsx
import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';

// 自定义渲染函数
export function renderWithProviders(
  ui: ReactElement,
  options?: RenderOptions
) {
  return render(ui, {
    // 添加全局 providers
    wrapper: ({ children }) => <div>{children}</div>,
    ...options
  });
}

// 创建模拟产品
export function createMockProduct(overrides = {}) {
  return {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    image: '/test.jpg',
    ...overrides
  };
}

// 创建模拟产品数组
export function createMockProducts(count: number) {
  return Array.from({ length: count }, (_, i) =>
    createMockProduct({
      id: String(i + 1),
      name: `Product ${i + 1}`
    })
  );
}
```

### 使用测试工具

```typescript
import { renderWithProviders, createMockProduct } from '../test/utils';

describe('ProductCard', () => {
  it('应该渲染产品', () => {
    const product = createMockProduct();
    renderWithProviders(<ProductCard {...product} />);
    
    expect(screen.getByText(product.name)).toBeInTheDocument();
  });
});
```

## 模拟（Mocking）

### 模拟函数

```typescript
import { vi } from 'vitest';

describe('带回调的组件', () => {
  it('应该调用回调函数', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick}>Click</Button>);
    
    await user.click(screen.getByRole('button'));
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### 模拟模块

```typescript
// 模拟整个模块
vi.mock('./api', () => ({
  fetchProducts: vi.fn(() => Promise.resolve([]))
}));

// 在测试中使用
import { fetchProducts } from './api';

it('应该加载产品', async () => {
  (fetchProducts as any).mockResolvedValue([
    { id: '1', name: 'Product 1' }
  ]);
  
  // 测试逻辑...
});
```

### 模拟计时器

```typescript
describe('自动隐藏消息', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('应该在 5 秒后隐藏成功消息', async () => {
    render(<SuccessMessage />);
    
    expect(screen.getByText('成功！')).toBeInTheDocument();
    
    // 快进 5 秒
    vi.advanceTimersByTime(5000);
    
    expect(screen.queryByText('成功！')).not.toBeInTheDocument();
  });
});
```

## 可访问性测试

### ARIA 属性测试

```typescript
describe('可访问性', () => {
  it('应该有正确的 ARIA 属性', () => {
    render(<Pagination currentPage={1} totalPages={3} onPageChange={vi.fn()} />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveAttribute('aria-label', '分页导航');
  });

  it('应该标记当前页', () => {
    render(<Pagination currentPage={2} totalPages={3} onPageChange={vi.fn()} />);
    
    const currentPage = screen.getByLabelText('第 2 页');
    expect(currentPage).toHaveAttribute('aria-current', 'page');
  });

  it('表单字段应该有正确的 ARIA 属性', async () => {
    render(<ContactForm />);
    
    const nameInput = screen.getByLabelText(/Your name/i);
    expect(nameInput).toHaveAttribute('aria-required', 'true');
    
    // 触发验证错误
    const submitButton = screen.getByRole('button', { name: /Submit/i });
    await userEvent.click(submitButton);
    
    // 检查错误状态
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');
    expect(nameInput).toHaveAttribute('aria-describedby', 'name-error');
  });
});
```

### 键盘导航测试

```typescript
describe('键盘导航', () => {
  it('应该支持 Tab 键导航', async () => {
    const user = userEvent.setup();
    
    render(<FilterBar {...defaultProps} />);
    
    // Tab 到筛选按钮
    await user.tab();
    expect(screen.getByRole('button', { name: /筛选/i }))
      .toHaveFocus();
    
    // Tab 到视图切换
    await user.tab();
    expect(screen.getByLabelText(/网格视图/i)).toHaveFocus();
  });

  it('应该支持 Enter 键激活按钮', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    
    render(<Button onClick={handleClick}>Submit</Button>);
    
    const button = screen.getByRole('button');
    button.focus();
    
    await user.keyboard('{Enter}');
    
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## 性能测试

### 渲染性能测试

```typescript
import { renderHook } from '@testing-library/react';

describe('性能', () => {
  it('useMemo 应该缓存计算结果', () => {
    const computeExpensive = vi.fn((n: number) => n * 2);
    
    const { result, rerender } = renderHook(
      ({ value }) => useMemo(() => computeExpensive(value), [value]),
      { initialProps: { value: 5 } }
    );
    
    expect(result.current).toBe(10);
    expect(computeExpensive).toHaveBeenCalledTimes(1);
    
    // 相同 props 重新渲染
    rerender({ value: 5 });
    
    // 不应该重新计算
    expect(computeExpensive).toHaveBeenCalledTimes(1);
    
    // 不同 props 重新渲染
    rerender({ value: 10 });
    
    // 应该重新计算
    expect(result.current).toBe(20);
    expect(computeExpensive).toHaveBeenCalledTimes(2);
  });
});
```

## 测试覆盖率

### 生成覆盖率报告

```bash
# 运行测试并生成覆盖率
npm test -- --coverage

# 覆盖率报告位置
coverage/
├── lcov-report/    # HTML 格式报告
│   └── index.html
├── coverage-final.json
└── lcov.info
```

### 覆盖率配置

```typescript
// vitest.config.ts
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.test.ts',
        '**/*.test.tsx',
      ],
      // 覆盖率阈值
      lines: 80,
      functions: 80,
      branches: 80,
      statements: 80
    }
  }
});
```

## 测试最佳实践

### 1. 遵循 AAA 模式

```typescript
it('应该添加产品到购物车', async () => {
  // Arrange - 准备
  const user = userEvent.setup();
  const product = createMockProduct();
  render(<ProductCard {...product} />);
  
  // Act - 执行
  await user.click(screen.getByRole('button', { name: /Add to Cart/i }));
  
  // Assert - 断言
  expect(screen.getByText(/Added to cart/i)).toBeInTheDocument();
});
```

### 2. 一个测试只测一件事

```typescript
// ❌ 不好：测试多个功能
it('应该处理表单', async () => {
  // 测试输入
  // 测试验证
  // 测试提交
  // 太多了！
});

// ✅ 好：拆分成多个测试
it('应该更新输入值', () => { });
it('应该验证必填字段', () => { });
it('应该提交有效表单', () => { });
```

### 3. 使用描述性的测试名称

```typescript
// ❌ 不好
it('works', () => { });
it('test 1', () => { });

// ✅ 好
it('应该在点击按钮时增加计数器', () => { });
it('应该在输入无效邮箱时显示错误消息', () => { });
```

### 4. 避免测试实现细节

```typescript
// ❌ 不好：测试内部状态
it('应该更新 state', () => {
  const { result } = renderHook(() => useState(0));
  // 测试 state 的具体实现
});

// ✅ 好：测试用户可见的行为
it('应该显示更新后的计数', async () => {
  render(<Counter />);
  await user.click(screen.getByRole('button'));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

### 5. 使用 Testing Library 查询优先级

```typescript
// 优先级从高到低：
// 1. getByRole - 最推荐
screen.getByRole('button', { name: /submit/i });

// 2. getByLabelText - 表单元素
screen.getByLabelText(/email/i);

// 3. getByPlaceholderText
screen.getByPlaceholderText(/enter email/i);

// 4. getByText
screen.getByText(/welcome/i);

// 5. getByTestId - 最后手段
screen.getByTestId('custom-element');
```

### 6. 清理副作用

```typescript
describe('组件副作用', () => {
  afterEach(() => {
    // 清理定时器
    vi.clearAllTimers();
    // 清理模拟
    vi.restoreAllMocks();
    // Testing Library 自动清理 DOM
  });
});
```

## 调试测试

### 调试技巧

```typescript
import { screen, debug } from '@testing-library/react';

it('调试测试', () => {
  render(<Component />);
  
  // 打印当前 DOM
  screen.debug();
  
  // 打印特定元素
  screen.debug(screen.getByRole('button'));
  
  // 使用 logTestingPlaygroundURL
  screen.logTestingPlaygroundURL();
});
```

### 使用 VS Code 调试

`.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Tests",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["test", "--", "--run"],
      "console": "integratedTerminal"
    }
  ]
}
```

---

**上一篇**: [部署指南](./06-deployment.md)  
**下一篇**: [API 规范](./08-api.md)
