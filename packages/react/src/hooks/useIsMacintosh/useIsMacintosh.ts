'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

const getSnapshot = () => navigator.userAgent.includes('Macintosh');

const getServerSnapshot = () => false;

export const useIsMacintosh = () => {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
};
