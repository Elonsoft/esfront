'use client';

import { DependencyList, EffectCallback, useEffect, useRef } from 'react';

/**
 * The hook that is similar to `useEffect` but ignores the first invocation.
 * @param effect Imperative function that can return a cleanup function.
 * @param deps If present, effect will only activate if the values in the list change.
 */
export const useUpdateEffect = (effect: EffectCallback, deps?: DependencyList) => {
  const render = useRef(0);
  const lastRender = useRef(0);

  // The render counter changes on every real render but stays stable across StrictMode's effect remount.
  /* eslint-disable react-hooks/refs */
  render.current += 1;
  /* eslint-enable react-hooks/refs */

  useEffect(() => {
    if (lastRender.current === render.current) {
      return;
    }

    const isFirst = lastRender.current === 0;
    lastRender.current = render.current;

    if (!isFirst) {
      return effect();
    }
  }, deps);
};
