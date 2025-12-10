import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useRateLimit } from './useRateLimit';

describe('useRateLimit', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('should allow actions within rate limit', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    expect(result.current.isRateLimited()).toBe(false);
    expect(result.current.isRateLimited()).toBe(false);
    expect(result.current.isRateLimited()).toBe(false);
  });

  it('should block actions after exceeding rate limit', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    // Use up all attempts
    expect(result.current.isRateLimited()).toBe(false);
    expect(result.current.isRateLimited()).toBe(false);
    expect(result.current.isRateLimited()).toBe(false);

    // Should be rate limited now
    expect(result.current.isRateLimited()).toBe(true);
    expect(result.current.isRateLimited()).toBe(true);
  });

  it('should reset after time window expires', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    // Use up all attempts
    act(() => {
      result.current.isRateLimited();
      result.current.isRateLimited();
      result.current.isRateLimited();
    });

    expect(result.current.isRateLimited()).toBe(true);

    // Fast forward past the time window
    act(() => {
      vi.advanceTimersByTime(61000);
    });

    // Should be allowed again
    expect(result.current.isRateLimited()).toBe(false);
  });

  it('should track remaining attempts', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    expect(result.current.getRemainingAttempts()).toBe(3);
    
    act(() => {
      result.current.isRateLimited();
    });
    expect(result.current.getRemainingAttempts()).toBe(2);
    
    act(() => {
      result.current.isRateLimited();
    });
    expect(result.current.getRemainingAttempts()).toBe(1);
    
    act(() => {
      result.current.isRateLimited();
    });
    expect(result.current.getRemainingAttempts()).toBe(0);
  });

  it('should calculate time until reset', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    // Make first attempt
    act(() => {
      result.current.isRateLimited();
    });

    const timeUntilReset = result.current.getTimeUntilReset();
    expect(timeUntilReset).toBeGreaterThan(0);
    expect(timeUntilReset).toBeLessThanOrEqual(60000);

    // Fast forward 30 seconds
    act(() => {
      vi.advanceTimersByTime(30000);
    });

    const newTimeUntilReset = result.current.getTimeUntilReset();
    expect(newTimeUntilReset).toBeLessThan(timeUntilReset);
  });

  it('should reset attempts manually', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    // Use up all attempts
    act(() => {
      result.current.isRateLimited();
      result.current.isRateLimited();
      result.current.isRateLimited();
    });

    expect(result.current.isRateLimited()).toBe(true);

    // Reset manually
    act(() => {
      result.current.reset();
    });

    // Should be allowed again
    expect(result.current.isRateLimited()).toBe(false);
    expect(result.current.getRemainingAttempts()).toBe(3);
  });

  it('should handle sliding window correctly', () => {
    const { result } = renderHook(() => useRateLimit(3, 60000));

    // Make 2 attempts
    act(() => {
      result.current.isRateLimited();
      result.current.isRateLimited();
    });

    // Wait 30 seconds
    act(() => {
      vi.advanceTimersByTime(30000);
    });

    // Make another attempt (should be allowed)
    expect(result.current.isRateLimited()).toBe(false);

    // Wait another 31 seconds (first 2 attempts should have expired)
    act(() => {
      vi.advanceTimersByTime(31000);
    });

    // Should have 2 attempts available now (3 total - 1 recent)
    expect(result.current.getRemainingAttempts()).toBe(2);
  });
});
