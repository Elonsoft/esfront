'use client';

import { useWebStorage } from '../useWebStorage/useWebStorage';

/**
 * The hook that manages a single `sessionStorage` key.
 * @param key The key of the sessionStorage.
 * @param initialValue The initial value to set, if value in `sessionStorage` is empty.
 * @param {Object} options The options object.
 * @param {boolean} [options.raw=true] If set true, hook will not attempt to JSON serialize stored values.
 * @param {boolean} [options.writeInitialValue=false] If set true, writes the initial value to the storage when it does not exist.
 * @param {Object} [options.serializer=JSON.stringify] Custom serializer.
 * @param {Object} [options.deserializer=JSON.parse] Custom deserializer.
 * @returns The current `sessionStorage` value, a callback to update the value and a callback to remove the value.
 */
export const useSessionStorage = <T = null>(
  key: string,
  initialValue?: T,
  options?: {
    raw?: boolean;
    writeInitialValue?: boolean;
    serializer?: (value: T) => string;
    deserializer?: (value: string) => T;
  }
): [T, (storageValue: T) => void, () => void] => {
  return useWebStorage('sessionStorage', key, initialValue, options);
};
