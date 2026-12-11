'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const subscribe = () => () => {};

const getSnapshot = () => !!navigator.geolocation;

const getServerSnapshot = () => false;

/**
 * The hook that that tracks user's geographic location.
 * @param options An optional object that provides configuration options for the location watch.
 * @returns Current position or position error, loading state and whether the Geolocation API is available.
 */
export const useGeolocation = (options?: PositionOptions) => {
  const isSupported = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { enableHighAccuracy, maximumAge, timeout } = options ?? {};
  const key = JSON.stringify([enableHighAccuracy, maximumAge, timeout]);

  const [position, setPosition] = useState<GeolocationPosition | null>(null);
  const [result, setResult] = useState<{ key: string; error: GeolocationPositionError | null }>({
    key: '',
    error: null,
  });

  const loading = isSupported && result.key !== key;
  const error = result.key === key ? result.error : null;

  useEffect(() => {
    if (!isSupported) {
      return;
    }

    let active = true;

    const onSuccess = (event: GeolocationPosition) => {
      if (!active) {
        return;
      }

      setPosition(event);
      setResult({ key, error: null });
    };

    const onError = (event: GeolocationPositionError) => {
      if (!active) {
        return;
      }

      setResult({ key, error: event });
    };

    const id = navigator.geolocation.watchPosition(onSuccess, onError, {
      enableHighAccuracy,
      maximumAge,
      timeout,
    });

    return () => {
      active = false;
      navigator.geolocation.clearWatch(id);
    };
  }, [enableHighAccuracy, maximumAge, timeout, isSupported, key]);

  return { position, error, loading, isSupported };
};
