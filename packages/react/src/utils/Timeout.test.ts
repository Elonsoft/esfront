import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Timeout } from './Timeout';

describe('Timeout', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('clears a pending timeout and never runs a callback scheduled with a non-finite delay', () => {
    const timeout = Timeout.create();
    const callback = vi.fn();

    timeout.start(100, callback);
    timeout.start(Infinity, callback);
    vi.advanceTimersByTime(1000);

    expect(callback).not.toHaveBeenCalled();
  });
});
