# @esfront/theme

- [Installation](#installation)
- [Usage](#usage)
  - [Baseline](#baseline)
- [Utilities](#utilities)
  - [Breakpoints](#breakpoints)
  - [Colors](#colors)
  - [Display](#display)
  - [Flex](#flex)
  - [Spacing](#spacing)
  - [Text alignment](#text-alignment)
  - [Typography](#typography)
  - [Scrollbars](#scrollbars)
  - [How overrides become classes](#how-overrides-become-classes)
  - [Component SCSS](#component-scss)
- [Customization](#customization)
  - [Settings](#settings-for-color-alphas-breakpoints-typography-and-utilities)
  - [Colors](#colors)

## Installation

Install the correct versions of each package, which are listed by the command:

```
npm info "@esfront/theme@latest" peerDependencies
```

If using npm 5+, use this shortcut:

```
npx install-peerdeps --dev @esfront/theme
```

## Usage

```scss
@use '@esfront/theme/settings';
@use '@esfront/theme/baseline';
@use '@esfront/theme/utilities';
@use '@esfront/theme/components';

@use '@esfront/theme/presets/colors' as colorsPresets;
@use '@esfront/theme/presets/shadows' as shadowsPresets;

@include settings.include;
@include baseline.include;
@include components.include;
@include utilities.include;

:root {
  @include colorsPresets.common;

  @include colorsPresets.light;
  @include shadowsPresets.light;

  @media (prefers-color-scheme: dark) {
    @include colorsPresets.dark;
    @include shadowsPresets.dark;
  }
}
```

### Baseline

The `baseline` layer is an opt-in set of global element styles. It does not set a font family or any typography level,
so an application is free to define its own:

```scss
body {
  font-family: 'Nunito Sans', sans-serif;
}
```

## Utilities

The `utilities` layer generates color, display, flex, spacing, text alignment, typography and scrollbar classes.

Include it once from the root stylesheet, as shown in [Usage](#usage).

### Breakpoints

All groups except scrollbars are generated once per breakpoint in `settings.$breakpoints`, using mobile-first prefixes:

- The breakpoint with the value `0` produces the unprefixed class.
- Every other breakpoint produces a `{name}:` prefix inside a `min-width` query.
- Default breakpoints are `sm` (640px) and `lg` (1280px).

For JavaScript media queries, use `createBreakpoints` from
[`@esfront/utils`](https://github.com/Elonsoft/esfront/tree/master/packages/utils). Keep the JavaScript map in sync with
`$breakpoints` when customizing the breakpoint scale.

For example, `hidden sm:flex` hides an element on mobile and displays it as flex from 640px.

### Colors

Color classes set `color` to a theme custom property, never a hardcoded value, so they follow the active color scheme
and runtime overrides.

Alpha classes are generated from `settings.$alphas`. Solid classes use the `500` level. Names match the token names
without the `--es-` prefix:

- `mono-a-a{level}` and `mono-a-500` set `color` from `--es-mono-a-a{level}` and `--es-mono-a-500`.
- `mono-b-a{level}` and `mono-b-500` set `color` from `--es-mono-b-a{level}` and `--es-mono-b-500`.

Default alpha levels are defined in [settings](/packages/theme/lib/settings/_settings-default-alphas.scss).

### Display

| Class          | `display`      |
| -------------- | -------------- |
| `hidden`       | `none`         |
| `inline`       | `inline`       |
| `block`        | `block`        |
| `inline-block` | `inline-block` |
| `flex`         | `flex`         |
| `grid`         | `grid`         |

### Flex

| Classes                                                                                                       | Property          |
| ------------------------------------------------------------------------------------------------------------- | ----------------- |
| `flex-row`, `flex-row-reverse`, `flex-col`, `flex-col-reverse`                                                | `flex-direction`  |
| `align-items-` + `start`, `end`, `center`, `baseline`, `baseline-last`, `stretch`                             | `align-items`     |
| `justify-content-` + `start`, `end`, `center`, `between`, `around`, `evenly`, `stretch`, `baseline`, `normal` | `justify-content` |

### Spacing

Spacing values are raw pixels rather than a step scale - `pt-16` is `padding-top: 16px` and `gap-16` is `gap: 16px`.

The literal `auto` produces `auto` in the padding and margin classes.

| Classes                             | Property                       | Scale                                                             |
| ----------------------------------- | ------------------------------ | ----------------------------------------------------------------- |
| `pt-` `pb-` `pl-` `pr-` `px-` `py-` | `padding`                      | `auto`, 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80 |
| `mt-` `mb-` `ml-` `mr-` `mx-` `my-` | `margin`                       | `auto`, 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80 |
| `gap-` `gap-x-` `gap-y-`            | `gap`, `column-gap`, `row-gap` | 2, 4, 6, 8, 12, 16, 20, 24, 32, 40                                |

### Text alignment

| Class               | `text-align` |
| ------------------- | ------------ |
| `text-align-left`   | `left`       |
| `text-align-right`  | `right`      |
| `text-align-center` | `center`     |

### Typography

One class is generated per key of `settings.$typography`:

| Levels                                     | Weight variants            |
| ------------------------------------------ | -------------------------- |
| `h1`, `h2`, `h3`, `h4`, `h5`, `h6`         | —                          |
| `subtitle1`, `subtitle2`                   | —                          |
| `body400`, `body300`, `body200`, `body100` | `-w40` (500), `-w50` (700) |
| `caption`                                  | `-w40` (500), `-w50` (700) |
| `mini200`                                  | —                          |
| `mini100`                                  | `-w50` (700)               |
| `micro`, `button`, `overline`              | —                          |

Sizes are declared in pixels but emitted in `rem`.

Levels with their own breakpoints, `h1`-`h4` by default, already scale - the responsive prefix switches between levels.

### Scrollbars

`scrollbar-{size}-{color}` sets a scrollbar style and `overflow: auto`.

Valid sizes are `normal` and `thin`, and valid colors are `mono-a`, `mono-b`, `black` and `white`.

Each combination exists as a class and as a same-named mixin in `@esfront/theme/helpers/scrollbars`.

Unlike the other groups, these classes are not breakpoint-prefixed.

### How overrides become classes

The spacing, typography, breakpoint and alpha scales are configured through `settings.$overrides`. See the
[settings example](#settings-for-color-alphas-breakpoints-typography-and-utilities) for the full shape.

#### `utilities`

- Each of `padding`, `margin` and `gap` is a list of suffixes, and a list replaces the matching scale.
- Each value becomes the suffix of every class in its group, so `4` in padding produces `pt-4` and `px-4`.
- Adding `'auto'` produces the `auto` classes.

#### `typography`

- Each key becomes the class name, so `display100` adds `.display100`.
- Setting a level to `false`, as the example does for `h4`-`h6`, removes its class.

#### `breakpoints`

- Each key becomes the prefix, and its value sets where the matching `min-width` query starts.

### Component SCSS

Component SCSS can use the mixins and functions in `@esfront/theme/helpers/*` instead of utility classes.

See the [helpers source](/packages/theme/lib/helpers) for the available names.

## Customization

### Settings for Color Alphas, Breakpoints, Typography and Utilities

For the default values of the settings refer to the [source code](/packages/theme/lib/settings).

```scss
@use '@esfront/theme/settings' with (
  $overrides: (
    alphas: (
      a25: false,
    ),
    breakpoints: (
      md: 900,
    ),
    typography: (
      display100: (
        font-size: 40,
        font-weight: 500,
        letter-spacing: 0.2,
        line-height: 46,
      ),
      h4: false,
      h5: false,
      h6: false,
    ),
    utilities: (
      gap: (
        0,
        2,
        4,
        8,
      ),
    ),
  )
);
```

### Colors

```scss
// ...

@use '@esfront/theme/helpers/colors';

@use '@esfront/theme/presets/colors' as colorsPresets;
@use '@esfront/theme/presets/shadows' as shadowsPresets;

:root {
  @include colorsPresets.common;

  @include colorsPresets.light;
  @include shadowsPresets.light;

  --es-primary-300: #6d2fff;

  @include colors.color-alphas('es-primary', #6d2fff);
}
```
