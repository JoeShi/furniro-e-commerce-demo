import { describe, it, expect } from 'vitest';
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
  });

  describe('Security Features', () => {
    it('should sanitize input by removing angle brackets', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name') as HTMLInputElement;
      await user.type(nameInput, '<script>alert("xss")</script>');
      
      // Angle brackets should be removed
      expect(nameInput.value).not.toContain('<');
      expect(nameInput.value).not.toContain('>');
    });

    it('should validate email with enhanced RFC 5322 compliant regex', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      
      // Fill other required fields
      await user.type(screen.getByLabelText('Your name'), 'John Doe');
      await user.type(messageInput, 'This is a test message with enough length');
      
      // Try invalid email
      await user.type(emailInput, 'invalid-email');
      await user.click(submitButton);
      
      expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    });

    it('should prevent malicious content in message field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      
      await user.type(nameInput, 'John Doe');
      await user.type(emailInput, 'john@example.com');
      await user.type(messageInput, '<script>alert("xss")</script>');
      await user.click(submitButton);
      
      // Should show error for malicious content
      expect(await screen.findByText(/invalid content/i)).toBeInTheDocument();
    });

    it('should enforce rate limiting on form submissions', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name');
      const emailInput = screen.getByLabelText('Email address');
      const messageInput = screen.getByLabelText('Message');
      const submitButton = screen.getByRole('button', { name: 'Submit' });
      
      // Fill form with valid data
      const fillForm = async () => {
        await user.clear(nameInput);
        await user.clear(emailInput);
        await user.clear(messageInput);
        await user.type(nameInput, 'John Doe');
        await user.type(emailInput, 'john@example.com');
        await user.type(messageInput, 'This is a valid test message');
      };
      
      // Submit 3 times (should succeed)
      await fillForm();
      await user.click(submitButton);
      expect(await screen.findByText(/Thank you for contacting us/i)).toBeInTheDocument();
      
      await fillForm();
      await user.click(submitButton);
      
      await fillForm();
      await user.click(submitButton);
      
      // 4th submission should be rate limited
      await fillForm();
      await user.click(submitButton);
      
      expect(await screen.findByText(/Too many submissions/i)).toBeInTheDocument();
    });

    it('should convert email to lowercase', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
      await user.type(emailInput, 'TEST@EXAMPLE.COM');
      
      expect(emailInput.value).toBe('test@example.com');
    });

    it('should remove numbers from name field', async () => {
      const user = userEvent.setup();
      render(<ContactForm />);
      
      const nameInput = screen.getByLabelText('Your name') as HTMLInputElement;
      await user.type(nameInput, 'John123Doe456');
      
      expect(nameInput.value).not.toMatch(/\d/);
    });
  });
});
