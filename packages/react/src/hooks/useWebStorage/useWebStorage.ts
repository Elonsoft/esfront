'use client';

import { useCallback, useEffect, useState } from 'react';

import { useLatest } from '../useLatest';

type WebStorageName = 'localStorage' | 'sessionStorage';

interface WebStorageOptions<T> {
  raw?: boolean;
  writeInitialValue?: boolean;
  serializer?: (value: T) => string;
  deserializer?: (value: string) => T;
}

const getStorage = (name: WebStorageName) => {
  return name === 'localStorage' ? window.localStorage : window.sessionStorage;
};

const readStorageValue = <T>(
  storage: WebStorageName,
  key: string,
  raw: boolean,
  deserializer: (value: string) => T,
  initialValue: T | undefined
): T => {
  try {
    const storageValue = getStorage(storage).getItem(key);

    if (storageValue === null) {
      return (initialValue ?? null) as unknown as T;
    }

    return raw ? (storageValue as unknown as T) : deserializer(storageValue);
  } catch {
    return (initialValue ?? null) as unknown as T;
  }
};

export const useWebStorage = <T = null>(
  storage: WebStorageName,
  key: string,
  initialValue: T | undefined,
  options: WebStorageOptions<T> | undefined
): [T, (storageValue: T) => void, () => void] => {
  const { raw = true, writeInitialValue, serializer = JSON.stringify, deserializer = JSON.parse } = options || {};

  const initialValueRef = useLatest(initialValue);

  const [state, setState] = useState(() => ({ key, value: (initialValue ?? null) as unknown as T }));

  if (state.key !== key) {
    setState({ key, value: (initialValue ?? null) as unknown as T });
  }

  const value = state.key === key ? state.value : ((initialValue ?? null) as unknown as T);

  useEffect(() => {
    const sync = () => {
      const nextValue = readStorageValue(storage, key, raw, deserializer, initialValueRef.current);

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState((prev) => (prev.key === key && Object.is(prev.value, nextValue) ? prev : { key, value: nextValue }));
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === key) {
        sync();
      }
    };

    // eslint-disable-next-line react-hooks/set-state-in-effect
    sync();
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('storage', onStorage);
    };
  }, [storage, key, raw, deserializer, initialValueRef]);

  useEffect(() => {
    if (initialValue === null || initialValue === undefined || !writeInitialValue) {
      return;
    }

    try {
      const webStorage = getStorage(storage);

      if (webStorage.getItem(key) === null) {
        webStorage.setItem(key, raw ? (initialValue as unknown as string) : serializer(initialValue));
      }
    } catch {
      // The storage is not accessible, nothing to write.
    }
  }, [storage, key, raw, serializer, initialValue, writeInitialValue]);

  const update = useCallback(
    (storageValue: T) => {
      try {
        getStorage(storage).setItem(key, raw ? (storageValue as unknown as string) : serializer(storageValue));
      } catch {
        // Keep the in-memory value in sync when storage is unavailable or full.
      }

      setState({ key, value: storageValue });
    },
    [storage, key, raw, serializer]
  );

  const remove = useCallback(() => {
    try {
      const webStorage = getStorage(storage);

      webStorage.removeItem(key);

      if (initialValue !== null && initialValue !== undefined && writeInitialValue) {
        webStorage.setItem(key, raw ? (initialValue as unknown as string) : serializer(initialValue));
      }
    } catch {
      // Keep the in-memory value in sync when storage is unavailable or full.
    }

    setState({ key, value: (initialValue ?? null) as unknown as T });
  }, [storage, key, raw, serializer, initialValue, writeInitialValue]);

  return [value, update, remove];
};
