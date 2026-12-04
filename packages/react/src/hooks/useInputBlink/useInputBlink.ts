'use client';

import { RefObject, useCallback, useRef } from 'react';

const BLINK_KEYFRAMES: Keyframe[] = [
  { opacity: 1, offset: 0 },
  { opacity: 1, offset: 0.2 },
  { opacity: 0, offset: 0.2 },
  { opacity: 0, offset: 0.4 },
  { opacity: 1, offset: 0.4 },
  { opacity: 1, offset: 0.6 },
  { opacity: 0, offset: 0.6 },
  { opacity: 0, offset: 0.8 },
  { opacity: 1, offset: 0.8 },
  { opacity: 1, offset: 1 },
];

const BLINK_DURATION = 300;

/**
 * The hook that makes an input blink to show that the value it received was rejected.
 * @param ref The ref of the element to blink.
 * @returns A function that starts the blink.
 */
export const useInputBlink = <T extends HTMLElement>(ref: RefObject<T | null>) => {
  const animation = useRef<Animation | null>(null);

  return useCallback(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    animation.current?.cancel();

    animation.current = element.animate(BLINK_KEYFRAMES, {
      duration: BLINK_DURATION,
    });
  }, [ref]);
};
