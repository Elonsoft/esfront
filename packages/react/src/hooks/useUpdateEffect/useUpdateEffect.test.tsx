import { ReactNode, StrictMode } from 'react';

import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useUpdateEffect } from './useUpdateEffect';

const StrictWrapper = ({ children }: { children: ReactNode }) => <StrictMode>{children}</StrictMode>;

describe('useUpdateEffect', () => {
  it('ignores the initial mount in StrictMode and runs on subsequent renders', () => {
    const effect = vi.fn();

    const { rerender } = renderHook(() => useUpdateEffect(effect), {
      wrapper: StrictWrapper,
    });

    expect(effect).not.toHaveBeenCalled();

    rerender();

    expect(effect).toHaveBeenCalledTimes(1);
  });

  it('runs only when dependencies change in StrictMode', () => {
    const effect = vi.fn();

    const { rerender } = renderHook(({ value }) => useUpdateEffect(effect, [value]), {
      wrapper: StrictWrapper,
      initialProps: { value: 0 },
    });

    expect(effect).not.toHaveBeenCalled();

    rerender({ value: 1 });

    expect(effect).toHaveBeenCalledTimes(1);

    rerender({ value: 1 });

    expect(effect).toHaveBeenCalledTimes(1);
  });
});
