'use client';

import { useCallback, useEffect, useState } from 'react';

import { useLatest } from '../useLatest';

interface Attributes {
  expires?: string;
  maxAge?: number;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'None' | 'Lax' | 'Strict';
}

function getCookie(name: string, data: string, attributes?: Attributes) {
  const cookie: string[] = [];
  cookie.push(`${encodeURIComponent(name)}=${encodeURIComponent(data)}`);

  if (attributes?.expires) {
    cookie.push(`expires=${attributes.expires}`);
  }

  if (attributes?.maxAge) {
    cookie.push(`max-age=${attributes.maxAge}`);
  }

  if (attributes?.path) {
    cookie.push(`path=${attributes.path}`);
  }

  if (attributes?.domain) {
    cookie.push(`domain=${attributes.domain}`);
  }

  if (attributes?.secure) {
    cookie.push(`secure`);
  }

  if (attributes?.sameSite) {
    cookie.push(`samesite=${attributes.sameSite}`);
  }

  return cookie.join('; ');
}

function writeCookie(name: string, data: string, attributes?: Attributes) {
  document.cookie = getCookie(name, data, attributes);
}

function readCookie(name: string) {
  const cookie = document.cookie.split('; ').find((c) => c.startsWith(`${encodeURIComponent(name)}=`));

  if (!cookie) {
    return null;
  }

  return decodeURIComponent(cookie.slice(cookie.indexOf('=') + 1));
}

const readCookieValue = <T extends string | null>(name: string, initialValue: T | undefined): string | T => {
  try {
    const cookie = readCookie(name);
    return cookie ?? ((initialValue ?? null) as T);
  } catch {
    return (initialValue ?? null) as T;
  }
};

/**
 * The hook that returns the current value of a cookie, a callback to update the cookie and a callback to remove the cookie.
 * @param name The name of the cookie.
 * @param initialValue The initial value to set, if cookie is empty.
 * @param {Object} options The options object.
 * @param {boolean} [options.writeInitialValue=false] If set true, writes the initial value to the storage when it does not exist.
 * @param {Object} [options.writeInitialValueAttributes] The cookie attribute values.
 * @returns The current value of a cookie, a callback to update the cookie and a callback to remove the cookie.
 */
export const useCookie = <T extends string | null = null>(
  name: string,
  initialValue?: T,
  options?: {
    writeInitialValue?: boolean;
    writeInitialValueAttributes?: Attributes;
  }
): [string | T, (data: string, attributes?: Attributes) => void, (attributes?: Attributes) => void] => {
  const { writeInitialValue, writeInitialValueAttributes } = options || {};
  const writeInitialValueAttributesRef = useLatest(writeInitialValueAttributes);

  const [state, setState] = useState<{ name: string; value: string | T }>(() => ({
    name,
    value: (initialValue ?? null) as T,
  }));

  if (state.name !== name) {
    setState({ name, value: (initialValue ?? null) as T });
  }

  const value = state.name === name ? state.value : ((initialValue ?? null) as T);

  useEffect(() => {
    const nextValue = readCookieValue(name, initialValue);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((prev) => (prev.name === name && Object.is(prev.value, nextValue) ? prev : { name, value: nextValue }));
  }, [name, initialValue]);

  useEffect(() => {
    if (initialValue === null || initialValue === undefined || !writeInitialValue) {
      return;
    }

    try {
      if (readCookie(name) === null) {
        writeCookie(name, initialValue, writeInitialValueAttributesRef.current);
      }
    } catch {
      // The cookie is not accessible, nothing to write.
    }
  }, [name, initialValue, writeInitialValue, writeInitialValueAttributesRef]);

  const update = useCallback(
    (data: string, attributes?: Attributes) => {
      writeCookie(name, data, attributes);
      setState({ name, value: data });
    },
    [name]
  );

  const remove = useCallback(
    (attributes?: Attributes) => {
      writeCookie(name, '', {
        ...attributes,
        expires: new Date(0).toUTCString(),
        maxAge: undefined,
      });

      if (initialValue !== null && initialValue !== undefined && writeInitialValue) {
        writeCookie(name, initialValue, writeInitialValueAttributes);
      }

      setState({ name, value: (initialValue ?? null) as T });
    },
    [name, initialValue, writeInitialValue, writeInitialValueAttributes]
  );

  return [value, update, remove];
};
