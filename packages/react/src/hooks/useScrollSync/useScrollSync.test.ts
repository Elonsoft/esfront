import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useScrollSync } from './useScrollSync';

describe('useScrollSync', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('syncs subsequent user scrolls when a synced ref is missing or does not emit a scroll event', () => {
    const a = document.createElement('div');
    const b = document.createElement('div');
    const aRef = { current: a };
    const bRef = { current: b };
    const missingRef = { current: null };

    renderHook(() => useScrollSync(aRef, bRef, missingRef));

    a.scrollLeft = 1;

    act(() => {
      a.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(16);
    });

    expect(b.scrollLeft).toBe(1);

    a.scrollLeft = 2;

    act(() => {
      a.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(16);
    });

    expect(b.scrollLeft).toBe(2);

    b.scrollLeft = 3;
    a.scrollLeft = 3;

    act(() => {
      a.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(16);
    });

    a.scrollLeft = 4;

    act(() => {
      a.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(16);
    });

    expect(b.scrollLeft).toBe(4);
  });
});
