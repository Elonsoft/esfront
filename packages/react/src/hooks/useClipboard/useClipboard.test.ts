import { createElement } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { act } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useClipboard } from './useClipboard';

const Status = () => {
  const { isReadSupported } = useClipboard();

  return createElement(isReadSupported ? 'div' : 'p', null, isReadSupported ? 'Paste' : 'Paste unavailable');
};

describe('useClipboard', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'clipboard');
  });

  it('hydrates without a mismatch and resolves read support after mount', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { readText: vi.fn() },
    });

    const container = document.createElement('div');
    container.innerHTML = renderToString(createElement(Status));
    const onRecoverableError = vi.fn();

    await act(async () => {
      hydrateRoot(container, createElement(Status), { onRecoverableError });

      await Promise.resolve();
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.textContent).toBe('Paste');
  });
});
