import { describe, expect, expectTypeOf, it } from 'vitest';

import { createBreakpoints } from './createBreakpoints';

describe('createBreakpoints', () => {
  it('exposes the normalized breakpoint values', () => {
    const breakpoints = createBreakpoints({
      0: 0,
      sm: 640,
      lg: 1280,
    });

    expect(breakpoints.values).toEqual({
      0: 0,
      sm: 640,
      lg: 1280,
    });

    expect(Object.isFrozen(breakpoints.values)).toBe(true);
  });

  it('builds media queries', () => {
    const breakpoints = createBreakpoints({
      0: 0,
      sm: 640,
      lg: 1280,
    });

    expect(breakpoints.up('sm')).toBe('(width >= 640px)');
    expect(breakpoints.down('lg')).toBe('(width < 1280px)');
    expect(breakpoints.between('sm', 'lg')).toBe('(640px <= width < 1280px)');

    expect(breakpoints.only(0)).toBe('(width < 640px)');
    expect(breakpoints.only('sm')).toBe('(640px <= width < 1280px)');
    expect(breakpoints.only('lg')).toBe('(width >= 1280px)');
  });

  it('orders only ranges by ascending breakpoint value', () => {
    const breakpoints = createBreakpoints({
      sm: 640,
      lg: 1280,
      md: 900,
      tablet: 640,
      base: 0,
    });

    expect(breakpoints.only('base')).toBe('(width < 640px)');
    expect(breakpoints.only('tablet')).toBe('(640px <= width < 900px)');
    expect(breakpoints.only('sm')).toBe('(640px <= width < 900px)');
    expect(breakpoints.only('md')).toBe('(900px <= width < 1280px)');
    expect(breakpoints.only('lg')).toBe('(width >= 1280px)');
  });

  it('infers breakpoint names from custom values', () => {
    const breakpoints = createBreakpoints({
      0: 0,
      sm: 640,
      lg: 1280,
    });

    expectTypeOf(breakpoints.up).parameter(0).toEqualTypeOf<0 | 'sm' | 'lg'>();
    expectTypeOf(breakpoints.down).parameter(0).toEqualTypeOf<0 | 'sm' | 'lg'>();
    expectTypeOf(breakpoints.between).parameter(0).toEqualTypeOf<0 | 'sm' | 'lg'>();
    expectTypeOf(breakpoints.between).parameter(1).toEqualTypeOf<0 | 'sm' | 'lg'>();
    expectTypeOf(breakpoints.only).parameter(0).toEqualTypeOf<0 | 'sm' | 'lg'>();
  });

  it('rejects unknown breakpoint names', () => {
    const breakpoints = createBreakpoints({ sm: 640 });

    expect(() => breakpoints.up('md' as never)).toThrow('Breakpoint "md" is not defined.');
  });
});
