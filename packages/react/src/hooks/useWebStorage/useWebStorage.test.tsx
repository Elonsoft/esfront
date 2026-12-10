import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { act, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useWebStorage } from './useWebStorage';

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

const WebStorage = ({ storage }: { storage: 'localStorage' | 'sessionStorage' }) => {
  const [value] = useWebStorage(storage, KEY, 'initial', undefined);

  return <span>{value}</span>;
};

describe('useWebStorage', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', { configurable: true, value: createStorage() });
    Object.defineProperty(window, 'sessionStorage', { configurable: true, value: createStorage() });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each(['localStorage', 'sessionStorage'] as const)(
    'applies the stored %s value after hydrating the server markup',
    async (storage) => {
      window[storage].setItem(KEY, 'stored');
      const element = <WebStorage storage={storage} />;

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
    }
  );
});
