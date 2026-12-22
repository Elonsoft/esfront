'use client';

import { useLayoutEffect, useRef } from 'react';

import { useLatest } from '../useLatest';

/**
 * The hook that sync scroll position between multiple elements.
 * @param ...refs The refs of the elements.
 */
export const useScrollSync = (...refs: Array<{ current?: HTMLElement | null }>) => {
  const pendingScrolls = useRef(new Map<HTMLElement, number>());
  const animationFrames = useRef(new Set<number>());

  const onScrollLatest = useLatest((event: Event) => {
    const target = event.target as HTMLElement;
    const expectedScrollLeft = pendingScrolls.current.get(target);

    if (expectedScrollLeft !== undefined) {
      pendingScrolls.current.delete(target);

      if (target.scrollLeft === expectedScrollLeft) {
        return;
      }
    }

    const targetScrollLeft = target.scrollLeft;
    const syncedRefs = refs.filter((ref) => ref.current && ref.current !== target);

    const frame = requestAnimationFrame(() => {
      animationFrames.current.delete(frame);

      syncedRefs.forEach((ref) => {
        const element = ref.current;

        if (!element || element.scrollLeft === targetScrollLeft) {
          return;
        }

        const previousScrollLeft = element.scrollLeft;
        element.scrollLeft = targetScrollLeft;

        if (element.scrollLeft !== previousScrollLeft) {
          pendingScrolls.current.set(element, element.scrollLeft);
        }
      });
    });

    animationFrames.current.add(frame);
  });

  useLayoutEffect(() => {
    return () => {
      animationFrames.current.forEach((frame) => {
        cancelAnimationFrame(frame);
      });

      animationFrames.current.clear();
      pendingScrolls.current.clear();
    };
  }, []);

  useLayoutEffect(
    () => {
      const onScroll = (event: Event) => {
        onScrollLatest.current(event);
      };

      refs.forEach((ref) => {
        if (ref.current) {
          ref.current.addEventListener('scroll', onScroll);
        }
      });

      return () => {
        refs.forEach((ref) => {
          if (ref.current) {
            ref.current.removeEventListener('scroll', onScroll);
          }
        });
      };
    },
    refs.map((ref) => ref.current)
  );
};
