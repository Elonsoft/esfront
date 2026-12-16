import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useThrottle } from './useThrottle';

const DELAY = 1000;
const NEW_DELAY = 2000;

describe('useThrottle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('reschedules the pending callback when delay changes', () => {
    const callback = vi.fn();
    const { rerender } = renderHook(({ delay, value }) => useThrottle(callback, delay, [value]), {
      initialProps: { delay: DELAY, value: 0 },
    });

    rerender({ delay: DELAY, value: 1 });
    rerender({ delay: NEW_DELAY, value: 1 });

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(NEW_DELAY - DELAY);
    });

    expect(callback).toHaveBeenCalledTimes(1);
  });
});
