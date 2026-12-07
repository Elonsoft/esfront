'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onStoreChange: () => void) => {
  window.addEventListener('online', onStoreChange);
  window.addEventListener('offline', onStoreChange);

  return () => {
    window.removeEventListener('online', onStoreChange);
    window.removeEventListener('offline', onStoreChange);
  };
};

const getSnapshot = () => navigator.onLine;

const getServerSnapshot = () => false;

/**
 * The hook that watches the online status of the browser.
 * @returns The online status of the browser.
 */
export const useOnLine = () => {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
