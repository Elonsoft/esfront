import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCallbackDebounce } from './useCallbackDebounce';

describe('useCallbackDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps a stable identity and invokes the latest callback and options', () => {
    const callback1 = vi.fn();
    const callback2 = vi.fn();
    const callback3 = vi.fn();

    const { result, rerender } = renderHook(
      ({ callback, delay, leading, trailing }) => useCallbackDebounce(callback, delay, { leading, trailing }),
      {
        initialProps: { callback: callback1, delay: 1000, leading: false, trailing: true },
      }
    );

    const stableCallback = result.current;

    rerender({ callback: callback2, delay: 200, leading: true, trailing: false });

    expect(result.current).toBe(stableCallback);

    act(() => {
      result.current('1');
    });

    expect(callback1).not.toHaveBeenCalled();
    expect(callback2).toHaveBeenCalledWith('1');

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(callback2).toHaveBeenCalledTimes(1);

    rerender({ callback: callback3, delay: 300, leading: false, trailing: true });

    act(() => {
      result.current('2');
      vi.advanceTimersByTime(299);
    });

    expect(callback3).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(callback3).toHaveBeenCalledWith('2');
  });

  it('clears a pending trailing call on unmount', () => {
    const callback = vi.fn();
    const { result, unmount } = renderHook(() =>
      useCallbackDebounce(callback, 1000, { leading: false, trailing: true })
    );

    act(() => {
      result.current('value');
    });

    unmount();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(callback).not.toHaveBeenCalled();
  });
});
