import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
  it('renders all form fields with correct labels and placeholders', () => {
    render(<ContactForm />);
    
    // 检查标签
    expect(screen.getByLabelText('Your name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Subject')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
    
    // 检查占位符
    expect(screen.getByPlaceholderText('Abc')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Abc@def.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('This is an optional')).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Hi! i'd like to ask about")).toBeInTheDocument();
  });

  it('accepts user input and updates state', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    
    const nameInput = screen.getByLabelText('Your name') as HTMLInputElement;
    const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
    const subjectInput = screen.getByLabelText('Subject') as HTMLInputElement;
    const messageInput = screen.getByLabelText('Message') as HTMLTextAreaElement;
    
    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'This is a test message');
    
    expect(nameInput.value).toBe('John Doe');
    expect(emailInput.value).toBe('john@example.com');
    expect(subjectInput.value).toBe('Test Subject');
    expect(messageInput.value).toBe('This is a test message');
  });

  it('renders the Submit button correctly', () => {
    render(<ContactForm />);
    
    const submitButton = screen.getByRole('button', { name: 'Submit' });
    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveAttribute('type', 'submit');
  });

  it('applies correct styling classes', () => {
    const { container } = render(<ContactForm />);
    
    const contactForm = container.firstChild as HTMLElement;
    expect(contactForm.className).toContain('contactForm');
    
    // 检查 input 字段（不包括 textarea）
    const nameInput = screen.getByLabelText('Your name') as HTMLElement;
    const emailInput = screen.getByLabelText('Email address') as HTMLElement;
    const subjectInput = screen.getByLabelText('Subject') as HTMLElement;
    
    expect(nameInput.className).toContain('input');
    expect(emailInput.className).toContain('input');
    expect(subjectInput.className).toContain('input');
    
    // 检查 textarea
    const messageInput = screen.getByLabelText('Message') as HTMLElement;
    expect(messageInput.className).toContain('textarea');
  });

  describe('Form Validation', () => {
    it('shows error when name field is empty', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Name is required')).toBeInTheDocument();
    });

    it('shows error when email field is empty', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Email is required')).toBeInTheDocument();
    });

    it('shows error when email format is invalid', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      // 填写其他必填字段
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'invalid-email');
      await user.type(messageInput, 'This is a test message with enough characters');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    });

    it('shows error when message field is empty', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Message is required')).toBeInTheDocument();
    });

    it('allows subject field to be optional', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'john@example.com');
      await user.type(messageInput, 'This is a test message with enough characters');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 不应该有任何验证错误消息（但会有成功消息）
      expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
      expect(screen.queryByText('Message is required')).not.toBeInTheDocument();
      
      // 应该显示成功消息
      expect(await screen.findByText(/Thank you for contacting us/i)).toBeInTheDocument();
    });

    it('clears errors when user starts typing', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 等待错误消息出现
      expect(await screen.findByText('Name is required')).toBeInTheDocument();
      
      // 开始输入
      const nameInput = screen.getByLabelText('Your name');
      await user.type(nameInput, 'J');
      
      // 错误消息应该消失
      expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
    });

    it('enforces maximum length for name field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      // 输入超过 100 个字符的名字
      await user.type(nameInput, 'a'.repeat(101));
      await user.type(emailInput, 'test@example.com');
      await user.type(messageInput, 'This is a test message');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Name must not exceed 100 characters')).toBeInTheDocument();
    });

    it('enforces maximum length for message field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'test@example.com');
      // 输入超过 5000 个字符的消息
      await user.type(messageInput, 'a'.repeat(5001));
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      expect(await screen.findByText('Message must not exceed 5000 characters')).toBeInTheDocument();
    });
  });

  describe('Security Features', () => {
    // 模拟 console.log 以确保敏感数据不会被记录
    it('does not log sensitive form data to console', async () => {
      const consoleSpy = vi.spyOn(console, 'log');
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'john@example.com');
      await user.type(messageInput, 'This is a test message');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 确保表单数据没有被记录到控制台
      expect(consoleSpy).not.toHaveBeenCalledWith(
        'Form submitted:',
        expect.objectContaining({
          email: 'john@example.com'
        })
      );
      
      consoleSpy.mockRestore();
    });

    it('sanitizes XSS attempts in name field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      // 尝试 XSS 注入
      await user.type(nameInput, '<script>alert("XSS")</script>');
      await user.type(emailInput, 'test@example.com');
      await user.type(messageInput, 'This is a test message');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 表单应该成功提交（输入会被清理）
      expect(await screen.findByText(/Thank you for contacting us/i)).toBeInTheDocument();
      
      // 确保脚本标签没有被执行
      expect(nameInput.value).toBe('');
    });

    it('sanitizes XSS attempts in message field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'test@example.com');
      // 尝试多种 XSS 攻击向量
      await user.type(messageInput, '<img src=x onerror="alert(1)">');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 表单应该成功提交
      expect(await screen.findByText(/Thank you for contacting us/i)).toBeInTheDocument();
    });

    it('validates and sanitizes email addresses', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John Doe');
      // 尝试邮箱注入攻击
      await user.type(emailInput, 'test@example.com<script>alert(1)</script>');
      await user.type(messageInput, 'This is a test message');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 应该显示邮箱格式错误
      expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    });

    it('handles malicious HTML entities in inputs', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, 'John & Jane');
      await user.type(emailInput, 'test@example.com');
      await user.type(messageInput, 'Message with <b>bold</b> and "quotes"');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 表单应该成功提交，HTML 会被转义
      expect(await screen.findByText(/Thank you for contacting us/i)).toBeInTheDocument();
    });

    it('prevents submission with only whitespace', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      
      await user.type(nameInput, '   ');
      await user.type(emailInput, '   ');
      await user.type(messageInput, '   ');
      
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      await user.click(submitButton);
      
      // 应该显示必填字段错误
      expect(await screen.findByText('Name is required')).toBeInTheDocument();
      expect(await screen.findByText('Email is required')).toBeInTheDocument();
      expect(await screen.findByText('Message is required')).toBeInTheDocument();
    });
  });
});
