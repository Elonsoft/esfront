// @vitest-environment node

import { renderToString } from 'react-dom/server';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { useIsMacintosh } from './useIsMacintosh';

const Probe = () => <span>{String(useIsMacintosh())}</span>;

const originalNavigator = globalThis.navigator;

describe('useIsMacintosh', () => {
  afterEach(() => {
    vi.stubGlobal('navigator', originalNavigator);
  });

  it.each([
    ['without navigator', undefined],
    ['with a Macintosh user agent', { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)' }],
  ])('renders the non-macintosh snapshot on the server %s', (_, navigatorValue) => {
    vi.stubGlobal('navigator', navigatorValue);

    expect(renderToString(<Probe />)).toBe('<span>false</span>');
  });
});
