import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCallbackThrottle } from './useCallbackThrottle';

const DELAY = 1000;

describe('useCallbackThrottle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(0);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('invokes the callback once for a burst with the latest arguments', () => {
    const callback = vi.fn();
    const { result } = renderHook(() => useCallbackThrottle(callback, DELAY));

    act(() => {
      result.current(1);
    });

    act(() => {
      vi.advanceTimersByTime(100);
      result.current(2);
    });

    act(() => {
      vi.advanceTimersByTime(100);
      result.current(3);
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(DELAY - 200);
    });

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(3);
  });
});
