'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type ScrollDirection = 'up' | 'down' | null;

const throttle = (callback: () => void, timeout: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const perform = () => {
    if (timer) {
      return;
    }

    timer = setTimeout(() => {
      callback();

      clearTimeout(timer);
      timer = undefined;
    }, timeout);
  };

  const cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  return { perform, cancel };
};

/**
 * The hook that tracks scrolling direction of the window or passed container.
 * @param {Object} params The params object.
 * @param [params.throttleTimeout] A number that is used as a timeout for internal throttle function.
 * @param [params.container] The container whose scrolling direction should be tracked.
 * @returns A string 'up', 'down' or null if the page hasn't been scrolled.
 */
export const useScrollDirection = (
  params: { throttleTimeout?: number; container?: HTMLElement } = {}
): ScrollDirection => {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>(null);

  const lastScroll = useRef(0);
  const { throttleTimeout = 5, container } = params;

  const updateScrollDirection = useCallback(() => {
    const scroll = container ? container.scrollTop : window.scrollY;

    setScrollDirection(scroll > lastScroll.current ? 'down' : 'up');
    lastScroll.current = Math.max(0, scroll);
  }, [container]);

  useEffect(() => {
    lastScroll.current = container ? container.scrollTop : window.scrollY;

    let isTicking = false;
    let frame: number | undefined;

    const { perform, cancel } = throttle(() => {
      updateScrollDirection();
      isTicking = false;
    }, throttleTimeout);

    const onScroll = () => {
      if (!isTicking) {
        frame = window.requestAnimationFrame(() => {
          frame = undefined;
          perform();
        });

        isTicking = true;
      }
    };

    const target = container || window;

    target.addEventListener('scroll', onScroll);

    return () => {
      target.removeEventListener('scroll', onScroll);

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }

      cancel();
    };
  }, [container, throttleTimeout, updateScrollDirection]);

  return scrollDirection;
};
