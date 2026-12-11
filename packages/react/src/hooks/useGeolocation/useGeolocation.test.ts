import { createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useGeolocation } from './useGeolocation';

const setGeolocation = (geolocation?: Partial<Geolocation>) => {
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: geolocation });
};

const Status = () => {
  const { isSupported, loading } = useGeolocation();
  const text = isSupported ? (loading ? 'Locating…' : 'Location available') : 'Location unavailable';

  return createElement(isSupported ? 'div' : 'p', null, text);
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

  it('hydrates without a mismatch and resolves support after mount', async () => {
    setGeolocation(undefined);

    const container = document.createElement('div');
    container.innerHTML = renderToString(createElement(Status));
    const onRecoverableError = vi.fn();

    setGeolocation({ watchPosition: vi.fn(() => 1), clearWatch: vi.fn() });

    await act(async () => {
      hydrateRoot(container, createElement(Status), { onRecoverableError });

      await Promise.resolve();
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.textContent).toBe('Locating…');
  });
});
