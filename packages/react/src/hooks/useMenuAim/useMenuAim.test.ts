import { MouseEvent as ReactMouseEvent } from 'react';

import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useMenuAim } from './useMenuAim';

const DELAY = 300;

const createEvent = (pageX: number, pageY: number) => ({ pageX, pageY }) as unknown as ReactMouseEvent<HTMLElement>;

describe('useMenuAim', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    { position: 'above', pageX: 50, pageY: 40 },
    { position: 'below', pageX: 50, pageY: 60 },
    { position: 'left', pageX: 40, pageY: 50 },
    { position: 'right', pageX: 60, pageY: 50 },
  ])('delays activation when the pointer moves toward a $position submenu', ({ position, pageX, pageY }) => {
    const rect = { left: 0, top: 0, width: 100, height: 100 } as DOMRect;
    const ref = { current: { getBoundingClientRect: () => rect } as HTMLElement };
    const target = document.createElement('div');
    const callback = vi.fn();

    const { result } = renderHook(() => useMenuAim(ref, position, true, callback));

    act(() => {
      result.current.onMouseMove(createEvent(50, 50));
      result.current.onMouseMove(createEvent(pageX, pageY));
      result.current.onMouseOver({ target } as unknown as ReactMouseEvent<HTMLElement>);
    });

    expect(callback).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(DELAY);
    });

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith(target);
  });
});
