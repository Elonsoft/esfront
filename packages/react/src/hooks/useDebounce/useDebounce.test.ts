import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useDebounce } from './useDebounce';

const DELAY = 300;
const PARTIAL_DELAY = 200;

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('calls the callback after the trailing delay', () => {
    const callback = vi.fn();

    renderHook(() => useDebounce(callback, DELAY, []));

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(DELAY - 1);
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('calls the callback immediately on the leading edge', () => {
    const callback = vi.fn();

    renderHook(() => useDebounce(callback, DELAY, [], { leading: true, trailing: false }));

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('restarts the delay when dependencies change', () => {
    const callback = vi.fn();
    const { rerender } = renderHook(({ value }) => useDebounce(callback, DELAY, [value]), {
      initialProps: { value: 1 },
    });

    act(() => {
      vi.advanceTimersByTime(PARTIAL_DELAY);
    });

    rerender({ value: 2 });

    act(() => {
      vi.advanceTimersByTime(DELAY - 1);
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('reschedules with the new delay and options when they change', () => {
    const callback = vi.fn();
    const { rerender } = renderHook(({ delay, options }) => useDebounce(callback, delay, [], options), {
      initialProps: { delay: DELAY, options: { leading: true, trailing: false } },
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(PARTIAL_DELAY);
    });

    rerender({ delay: DELAY * 2, options: { leading: false, trailing: true } });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(DELAY - 1);
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(callback).toHaveBeenCalledTimes(2);
  });
});
