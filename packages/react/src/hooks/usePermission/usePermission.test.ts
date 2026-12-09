import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { usePermission } from './usePermission';

const setPermissions = (permissions?: Partial<Permissions>) => {
  Object.defineProperty(navigator, 'permissions', { configurable: true, value: permissions });
};

describe('usePermission', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'permissions');
  });

  it('stays empty when the Permissions API is unavailable or rejects', async () => {
    {
      setPermissions(undefined);

      const { result } = renderHook(() => usePermission({ name: 'camera' }));

      expect(result.current).toBe('');
    }

    {
      setPermissions({ query: vi.fn().mockRejectedValue(new Error('unsupported')) });

      const { result } = renderHook(() => usePermission({ name: 'camera' }));

      await act(async () => {});

      expect(result.current).toBe('');
    }
  });
});
