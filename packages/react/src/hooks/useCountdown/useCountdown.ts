'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { WebStorage } from '../../utils';
import { useLatest } from '../useLatest';

export type UseCountdownOptions = {
  /** Initial duration in seconds. Defaults to 0. */
  seconds?: number;
  /** Start automatically on mount. Defaults to false. */
  autoStart?: boolean;
  /** Called once when the timer reaches zero. */
  onComplete?: () => void;
} & (
  | {
      /** Omit to keep countdown state in memory only. */
      storage?: undefined;
      storageKey?: never;
    }
  | {
      /** Storage backend used to persist the deadline. */
      storage: 'local' | 'session';
      /** Key under which the deadline is persisted. */
      storageKey: string;
    }
);

export type UseCountdownResult = {
  /** Remaining whole seconds. */
  seconds: number;
  /** Whether the countdown is running. */
  isRunning: boolean;
  /** Starts or restarts the countdown with the given duration, or the initial duration when omitted. */
  start: (seconds?: number) => void;
  /** Stops the countdown and clears the persisted deadline. */
  stop: () => void;
  /** Stops the countdown and restores the initial duration. */
  reset: () => void;
};

type CountdownStorage = 'local' | 'session';

const getStorageName = (storage: CountdownStorage) => (storage === 'local' ? 'localStorage' : 'sessionStorage');

const readStoredDeadline = (storage: CountdownStorage | undefined, key: string | undefined): number | undefined => {
  if (storage === undefined || key === undefined) {
    return undefined;
  }

  const value = new WebStorage(getStorageName(storage), key).getItem();

  if (value === null) {
    return undefined;
  }

  const deadline = Number(value);

  return Number.isFinite(deadline) ? deadline : undefined;
};

const writeStoredDeadline = (storage: CountdownStorage | undefined, key: string | undefined, deadline: number) => {
  if (storage === undefined || key === undefined) {
    return;
  }

  new WebStorage(getStorageName(storage), key).setItem(String(deadline));
};

const removeStoredDeadline = (storage: CountdownStorage | undefined, key: string | undefined) => {
  if (storage === undefined || key === undefined) {
    return;
  }

  new WebStorage(getStorageName(storage), key).removeItem();
};

const normalizeSeconds = (seconds: number) => Math.max(0, Math.ceil(seconds));

/**
 * The hook that runs a countdown timer and optionally persists its absolute deadline.
 * @param options The options object.
 * @param [options.seconds=0] The initial duration in seconds.
 * @param [options.autoStart=false] Whether to start the countdown automatically on mount.
 * @param [options.onComplete] The callback called once when the countdown reaches zero.
 * @param [options.storage] The storage backend used to persist the deadline.
 * @param [options.storageKey] The key under which the deadline is persisted.
 * @returns The remaining `seconds`, `isRunning` flag and `start`, `stop` and `reset` callbacks.
 */
export const useCountdown = (options?: UseCountdownOptions): UseCountdownResult => {
  const { seconds = 0, autoStart = false, onComplete } = options ?? {};
  const storage = options?.storage;
  const storageKey = options?.storageKey;

  const initialSeconds = normalizeSeconds(seconds);

  const initialSecondsRef = useLatest(initialSeconds);
  const storageRef = useRef(storage);
  const storageKeyRef = useRef(storageKey);
  const autoStartRef = useRef(autoStart);
  const onCompleteRef = useLatest(onComplete);

  const [state, setState] = useState(() => ({ seconds: initialSeconds, isRunning: false }));
  const deadlineRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const clearStoredDeadline = useCallback(() => {
    removeStoredDeadline(storageRef.current, storageKeyRef.current);
  }, []);

  const finish = useCallback(() => {
    deadlineRef.current = null;
    clearTimer();
    clearStoredDeadline();
    setState({ seconds: 0, isRunning: false });
    onCompleteRef.current?.();
  }, [clearStoredDeadline, clearTimer, onCompleteRef]);

  const tick = useCallback(() => {
    const deadline = deadlineRef.current;

    if (deadline === null) {
      return;
    }

    const remaining = normalizeSeconds((deadline - Date.now()) / 1000);

    if (remaining === 0) {
      finish();
      return;
    }

    setState((prev) => (prev.seconds === remaining && prev.isRunning ? prev : { seconds: remaining, isRunning: true }));
  }, [finish]);

  const start = useCallback(
    (duration = initialSecondsRef.current) => {
      clearTimer();
      deadlineRef.current = null;

      const total = normalizeSeconds(duration);

      if (total === 0) {
        clearStoredDeadline();
        setState({ seconds: 0, isRunning: false });
        return;
      }

      const deadline = Date.now() + total * 1000;

      deadlineRef.current = deadline;
      writeStoredDeadline(storageRef.current, storageKeyRef.current, deadline);
      setState({ seconds: total, isRunning: true });
      intervalRef.current = setInterval(tick, 1000);
    },
    [clearStoredDeadline, clearTimer, tick]
  );

  const stop = useCallback(() => {
    clearTimer();
    deadlineRef.current = null;
    clearStoredDeadline();
    setState((prev) => (prev.isRunning ? { seconds: prev.seconds, isRunning: false } : prev));
  }, [clearStoredDeadline, clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    deadlineRef.current = null;
    clearStoredDeadline();
    setState({ seconds: initialSecondsRef.current, isRunning: false });
  }, [clearStoredDeadline, clearTimer]);

  useEffect(() => {
    const storedDeadline = readStoredDeadline(storageRef.current, storageKeyRef.current);

    if (storedDeadline !== undefined) {
      const now = Date.now();

      if (storedDeadline > now) {
        deadlineRef.current = storedDeadline;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState({ seconds: normalizeSeconds((storedDeadline - now) / 1000), isRunning: true });
        intervalRef.current = setInterval(tick, 1000);
        return clearTimer;
      }

      removeStoredDeadline(storageRef.current, storageKeyRef.current);
    }

    if (autoStartRef.current) {
      start();
    }

    return clearTimer;
  }, [clearTimer, start, tick]);

  return { seconds: state.seconds, isRunning: state.isRunning, start, stop, reset };
};
