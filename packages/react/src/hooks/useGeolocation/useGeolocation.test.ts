import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { useGeolocation } from './useGeolocation';

const setGeolocation = (geolocation?: Geolocation) => {
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: geolocation });
};

describe('useGeolocation', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'geolocation');
  });

  it('reports unsupported when the Geolocation API is unavailable', () => {
    setGeolocation(undefined);

    const { result } = renderHook(() => useGeolocation());

    expect(result.current).toMatchObject({ isSupported: false, loading: false });
  });
});
