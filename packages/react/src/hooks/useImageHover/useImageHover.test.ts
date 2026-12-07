import { MouseEvent as ReactMouseEvent } from 'react';

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useImageHover } from './useImageHover';

const getEvent = (clientX: number) =>
  ({
    clientX,
    currentTarget: {
      getBoundingClientRect: () => ({ left: 100, width: 400 }),
    },
  }) as unknown as ReactMouseEvent<HTMLElement>;

const move = (handler: (event: ReactMouseEvent<HTMLElement>) => void, clientX: number) => {
  act(() => {
    handler(getEvent(clientX));
  });
};

const leave = (handler: (event: ReactMouseEvent<HTMLElement>) => void) => {
  act(() => {
    handler(getEvent(0));
  });
};

describe('useImageHover', () => {
  it('maps the pointer position and clamps it to the valid range', () => {
    const { result } = renderHook(() => useImageHover(4));

    move(result.current.onMouseMove, 200);
    expect(result.current.index).toBe(1);

    move(result.current.onMouseMove, 500);
    expect(result.current.index).toBe(3);

    move(result.current.onMouseMove, 50);
    expect(result.current.index).toBe(3);

    leave(result.current.onMouseLeave);
    expect(result.current.index).toBe(0);
  });

  it('keeps the index valid for empty, single and reset values', () => {
    {
      const { result } = renderHook(() => useImageHover(0));
      move(result.current.onMouseMove, 200);
      expect(result.current.index).toBe(0);
    }

    {
      const { result } = renderHook(() => useImageHover(1));
      move(result.current.onMouseMove, 200);
      expect(result.current.index).toBe(0);
    }

    {
      const { result } = renderHook(() => useImageHover(3, { reset: 10 }));
      leave(result.current.onMouseLeave);
      expect(result.current.index).toBe(2);
    }
  });
});
