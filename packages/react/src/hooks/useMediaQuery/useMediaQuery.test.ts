import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useMediaQuery } from './useMediaQuery';

const QUERY = '(min-width: 640px)';

const createMediaQueryList = (initialMatches: boolean) => {
  const listeners = new Set<() => void>();
  const state = { matches: initialMatches };

  const mediaQueryList = {
    get matches() {
      return state.matches;
    },
    media: '',
    onchange: null,
    addEventListener: vi.fn((_: string, listener: () => void) => listeners.add(listener)),
    removeEventListener: vi.fn((_: string, listener: () => void) => listeners.delete(listener)),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as unknown as MediaQueryList;

  return {
    mediaQueryList,
    notify: () => listeners.forEach((listener) => listener()),
    setMatches: (matches: boolean) => {
      state.matches = matches;
    },
  };
};

describe('useMediaQuery', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('tracks media query changes', () => {
    const { mediaQueryList, notify, setMatches } = createMediaQueryList(false);

    vi.spyOn(window, 'matchMedia').mockReturnValue(mediaQueryList);

    const { result } = renderHook(() => useMediaQuery(QUERY));

    expect(result.current).toBe(false);

    act(() => {
      setMatches(true);
      notify();
    });

    expect(result.current).toBe(true);
  });

  it('subscribes to the media query', () => {
    const { mediaQueryList } = createMediaQueryList(false);
    const matchMedia = vi.spyOn(window, 'matchMedia').mockReturnValue(mediaQueryList);

    renderHook(() => useMediaQuery(QUERY));

    expect(matchMedia).toHaveBeenCalledWith(QUERY);
    expect(mediaQueryList.addEventListener).toHaveBeenCalledWith('change', expect.any(Function));
  });
});
