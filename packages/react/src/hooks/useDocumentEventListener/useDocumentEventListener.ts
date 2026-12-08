'use client';

import { useEffect } from 'react';

import { useLatest } from '../useLatest';

/**
 * The hook that sets up a function that will be called whenever the specified event is delivered to the `document`. The
 * listener is reattached whenever the event type or capture option changes.
 * @param type A case-sensitive string representing the event type to listen for.
 * @param callback The function that receives a notification when an event of the specified type occurs.
 * @param options An object that specifies characteristics about the event listener.
 */
export const useDocumentEventListener = <K extends keyof DocumentEventMap>(
  type: K,
  callback: (event: DocumentEventMap[K]) => any,
  options?: boolean | AddEventListenerOptions
) => {
  const latestCallback = useLatest(callback);
  const capture = typeof options === 'boolean' ? options : Boolean(options?.capture);

  useEffect(() => {
    const onEvent = (event: DocumentEventMap[K]) => {
      return latestCallback.current(event);
    };

    document.addEventListener(type, onEvent, options);

    return () => {
      document.removeEventListener(type, onEvent, options);
    };
  }, [type, capture]);
};
