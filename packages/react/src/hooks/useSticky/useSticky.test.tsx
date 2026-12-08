// @vitest-environment node

import { useRef } from 'react';
import { renderToString } from 'react-dom/server';

import { describe, expect, it } from 'vitest';

import { useSticky } from './useSticky';

const Sticky = () => {
  const ref = useRef<HTMLDivElement>(null);
  useSticky(ref, { top: 0 });

  return <div ref={ref} />;
};

describe('useSticky', () => {
  it('renders on the server without a document', () => {
    expect(() => renderToString(<Sticky />)).not.toThrow();
  });
});
