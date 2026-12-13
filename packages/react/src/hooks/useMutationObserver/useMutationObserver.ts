'use client';

import { RefObject, useEffect } from 'react';

import { useLatest } from '../useLatest';

/**
 * The hook that provides a way to watch for changes being made to the DOM tree.
 * @param element A reference to an Element to be watched.
 * @param callback The function called whenever a DOM element changes.
 * @param options An options object allowing you to set options for the observation.
 */
export const useMutationObserver = (
  element: RefObject<Element | null>,
  callback: (entries: MutationRecord[]) => void,
  options: MutationObserverInit = {}
) => {
  const latestCallback = useLatest(callback);
  const { attributes, attributeFilter, attributeOldValue, characterData, characterDataOldValue, childList, subtree } =
    options;
  const attributeFilterKey = JSON.stringify(attributeFilter);

  useEffect(() => {
    if (element.current) {
      const mutationObserver = new MutationObserver((entries: MutationRecord[]) => {
        latestCallback.current(entries);
      });

      mutationObserver.observe(element.current, {
        attributes,
        attributeFilter,
        attributeOldValue,
        characterData,
        characterDataOldValue,
        childList,
        subtree,
      });

      return () => {
        mutationObserver.disconnect();
      };
    }
  }, [
    element.current,
    attributes,
    attributeFilterKey,
    attributeOldValue,
    characterData,
    characterDataOldValue,
    childList,
    subtree,
  ]);
};
