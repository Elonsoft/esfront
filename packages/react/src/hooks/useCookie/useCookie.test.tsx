import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { act, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useCookie } from './useCookie';

const KEY = 'hydration-test';

const Cookie = () => <span>{useCookie(KEY, 'initial')[0]}</span>;

describe('useCookie', () => {
  afterEach(() => {
    document.cookie = `${KEY}=; expires=${new Date(0).toUTCString()}`;
    vi.restoreAllMocks();
  });

  it('applies the stored value after hydrating the server markup', async () => {
    document.cookie = `${KEY}=stored`;
    const element = <Cookie />;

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
