import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { act, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCookie } from './useCookie/useCookie';
import { useLocalStorage } from './useLocalStorage/useLocalStorage';
import { useSessionStorage } from './useSessionStorage/useSessionStorage';

const KEY = 'hydration-test';

const createStorage = () => {
  const values = new Map<string, string>();

  return {
    getItem: (key: string) => values.get(key) ?? null,
    removeItem: (key: string) => {
      values.delete(key);
    },
    setItem: (key: string, value: string) => {
      values.set(key, String(value));
    },
  } as unknown as Storage;
};

const LocalStorage = () => <span>{useLocalStorage(KEY, 'initial')[0]}</span>;

const SessionStorage = () => <span>{useSessionStorage(KEY, 'initial')[0]}</span>;

const Cookie = () => <span>{useCookie(KEY, 'initial')[0]}</span>;

describe('storage hooks hydration', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', { configurable: true, value: createStorage() });
    Object.defineProperty(window, 'sessionStorage', { configurable: true, value: createStorage() });
  });

  afterEach(() => {
    window.localStorage.removeItem(KEY);
    window.sessionStorage.removeItem(KEY);
    document.cookie = `${KEY}=; expires=${new Date(0).toUTCString()}`;
    vi.restoreAllMocks();
  });

  it.each([
    {
      name: 'localStorage',
      setup: () => window.localStorage.setItem(KEY, 'stored'),
      element: <LocalStorage />,
    },
    {
      name: 'sessionStorage',
      setup: () => window.sessionStorage.setItem(KEY, 'stored'),
      element: <SessionStorage />,
    },
    {
      name: 'cookie',
      setup: () => {
        document.cookie = `${KEY}=stored`;
      },
      element: <Cookie />,
    },
  ])('renders the initial markup and applies the $name value after hydration', async ({ setup, element }) => {
    setup();

    const container = document.body.appendChild(document.createElement('div'));
    container.innerHTML = renderToString(element);

    expect(container.textContent).toBe('initial');

    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    let root: ReturnType<typeof hydrateRoot> | undefined;

    await act(async () => {
      root = hydrateRoot(container, element);
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(container.textContent).toBe('stored');
    });

    expect(consoleError).not.toHaveBeenCalled();

    act(() => {
      root?.unmount();
    });

    container.remove();
  });
});
