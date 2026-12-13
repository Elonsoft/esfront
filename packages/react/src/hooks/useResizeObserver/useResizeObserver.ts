'use client';

import { RefObject, useEffect } from 'react';

import { useLatest } from '../useLatest';

/**
 * The hook that reports changes to the dimensions of an `Element`'s content or border box.
 * @param element A reference to an Element to be observed.
 * @param callback The function called whenever an observed resize occurs.
 * @param options An options object allowing you to set options for the observation.
 */
export const useResizeObserver = (
  element: RefObject<Element | null>,
  callback: (entries: ResizeObserverEntry[]) => void,
  options: ResizeObserverOptions = {}
) => {
  const latestCallback = useLatest(callback);
  const { box } = options;

  useEffect(() => {
    if (element.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        latestCallback.current(entries);
      });

      resizeObserver.observe(element.current, { box });

      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [element.current, box]);
};
