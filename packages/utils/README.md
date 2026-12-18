# @esfront/utils

Framework-agnostic helpers shared across the esfront packages.

## Installation

```bash
npm install @esfront/utils
```

## Usage

Pass a map of breakpoint names to widths in pixels. For predictable `only` ranges, list the breakpoints in ascending
width order. If you customize the theme, keep this map in sync with the theme's `$breakpoints` setting.

```ts
import { createBreakpoints } from '@esfront/utils';

const breakpoints = createBreakpoints({ xs: 0, sm: 640, lg: 1280 });

breakpoints.up('sm'); // (width >= 640px)
breakpoints.down('lg'); // (width < 1280px)
breakpoints.between('sm', 'lg'); // (640px <= width < 1280px)
breakpoints.only('xs'); // (width < 640px)
breakpoints.only('sm'); // (640px <= width < 1280px)
breakpoints.only('lg'); // (width >= 1280px)
```

- `up(name)` includes the named width; `down(name)` excludes it.
- `between(lower, upper)` includes the lower width and excludes the upper width.
- The current implementation of `only(name)` uses the next key in the map's key order as the exclusive upper bound. For
  a zero-width breakpoint followed by another key, it omits the lower bound. For the last key, it returns the same query
  as `up(name)`.

The `BreakpointValues` type describes a name-to-width map. The helper returns `Breakpoints<Values>`, which infers the
allowed names from that map and exposes a frozen copy as `values`. Passing an unknown name at runtime throws.

The helper only builds strings. It doesn't access the browser or evaluate the queries, so you can use it during server
rendering.

## License

This project is licensed under the terms of the [MIT license](/LICENSE).
