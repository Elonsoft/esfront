'use client';

import { useWebStorage } from '../useWebStorage/useWebStorage';

/**
 * The hook that manages a single `localStorage` key.
 * @param key The key of the localStorage.
 * @param initialValue The initial value to set, if value in `localStorage` is empty.
 * @param {Object} options The options object.
 * @param {boolean} [options.raw=true] If set true, hook will not attempt to JSON serialize stored values.
 * @param {boolean} [options.writeInitialValue=false] If set true, writes the initial value to the storage when it does not exist.
 * @param {Object} [options.serializer=JSON.stringify] Custom serializer.
 * @param {Object} [options.deserializer=JSON.parse] Custom deserializer.
 * @returns The current `localStorage` value, a callback to update the value and a callback to remove the value.
 */
export const useLocalStorage = <T = null>(
  key: string,
  initialValue?: T,
  options?: {
    raw?: boolean;
    writeInitialValue?: boolean;
    serializer?: (value: T) => string;
    deserializer?: (value: string) => T;
  }
): [T, (storageValue: T) => void, () => void] => {
  return useWebStorage('localStorage', key, initialValue, options);
};
