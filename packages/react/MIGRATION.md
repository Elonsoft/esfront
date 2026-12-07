# Migration Guide

- [0.17.0 → 0.18.0](#0170--0180)
  - [React 19](#react-19)
  - [HTML Markup](#html-markup)
- [0.16.0 → 0.17.0](#0160--0170)
  - [MUI Removal](#mui-removal)
  - [Theme Replacement](#theme-replacement)
  - [Baseline Styles](#baseline-styles)
  - [New Components](#new-components)
- [0.14.0 → 0.15.0](#0140--0150)
  - [Theme Package](#theme-package)
  - [Class Names](#class-names)
- [0.11.14 → 0.12.0](#01114--0120)
  - [Markup and Style Changes](#markup-and-style-changes)
  - [Tooltip Replacement](#tooltip-replacement)
- [0.10.1 → 0.11.0](#0101--0110)
  - [Package Name](#package-name)
  - [CSS Theme Variables](#css-theme-variables)
  - [Components Replacement](#components-replacement)

## 0.17.0 → 0.18.0

### React 19

React 18 is no longer supported. The `react` and `react-dom` peer dependencies require `^19.0.0`, so upgrade your
project first:

```bash
npm install react@^19 react-dom@^19
npm install --save-dev @types/react@^19 @types/react-dom@^19
```

Follow the [official React 19 upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide) for the changes
it requires in your own code.

### HTML Markup

The components now produce valid HTML. Some of them rendered block elements, usually `div`, inside elements that only
allow phrasing content, or inside a `ul` without an `li`.

The rendered elements have changed, but the visible result is intended to remain the same. Custom CSS selectors, DOM
tests and layout assumptions may need an update.

- `AutocompleteMenu`: group dividers render as `li` with `role="presentation"`.
- `AudioPlayer`: the rate menu divider renders as `li` with `role="presentation"`.
- `ButtonBase`: the wrapper around the children is a `div` for flow-content roots and a `span` otherwise.
- `CheckboxIcon`: the root changed from `div` to `span`.
- `DialogClose`: the escape key label changed from `div` to `span`.
- `Divider`: the root is configurable with the new `component` prop and receives the new `role` prop.
- `Dropzone`: the heading, heading text, subheading and icon changed from `div` to `span`.
- `FormControlLabel`: the label changed from `div` to `span`.
- `MenuGroup`: the root changed from `div` to `li` with `role="presentation"`.
- `PaginationPages`: every page item is now wrapped in `li.es-pagination-pages__item`.
- `RadioIcon`: the root and the circle changed from `div` to `span`.
- `SFSFilters`, `SFSSorting`, `SortingMenu`: labels and badges changed from `div` to `span`.
- `SidebarItem`, `SidenavItem`: tooltip dividers render as `li` with `role="presentation"`.
- `SidebarItem`, `SidenavItem`: list items render as `div` instead of `li`.
- `Slider`: `aria-valuemin` and `aria-valuemax` are omitted when equal to `min` and `max`.
- `SvgIcon`: the container rendered with `container` changed from `div` to `span`.
- `Switch`: the thumb changed from `div` to `span`.
- `TouchRipple`: the root changed from `div` to `span`.

`Divider` can now adapt to its container instead of forcing a hard-coded `div`. The new `component` prop sets the root
element and the new `role` prop is passed to it. The default root is still `div`. When placed inside a list or a menu,
render it as a separator of that list:

```tsx
<Divider component="li" role="presentation" />
```

## 0.16.0 → 0.17.0

### MUI Removal

The library no longer depends on MUI. `@mui/material`, `@mui/system`, `@emotion/react` and `@emotion/styled` are removed
from the peer dependencies, so you can drop them from your project unless you use them on your own.

Two new peer dependencies have to be installed instead:

```bash
npm install @floating-ui/react-dom react-transition-group
```

### Theme Replacement

`createTheme`, `ThemeProvider`, `breakpoints` and `createTypography` are removed. Default props and localization are now
supplied by the `DefaultPropsProvider` component, and all design tokens live in `@esfront/theme`.

If your setup looks like this:

```tsx
const theme = createTheme(
  {
    paletteLight: {
      ...palettes.common,
      ...palettes.light,
    },
  },
  { ...ruRU, ru }
);

const Application = () => <ThemeProvider theme={theme}>{/* ... */}</ThemeProvider>;
```

Please migrate it to look like this instead:

```tsx
const Application = () => <DefaultPropsProvider value={ru.components}>{/* ... */}</DefaultPropsProvider>;
```

To customize a component globally, spread the locale before your own defaults:

```tsx
<DefaultPropsProvider value={{ ...ru.components, ESDrawer: { defaultProps: { anchor: 'right' } } }}>
```

Any remaining usage of the MUI theme, such as `theme.vars.palette`, `sx` or `styled`, has to be replaced with the scss
variables and mixins of `@esfront/theme`.

### Baseline Styles

`ThemeProvider` used to render MUI `CssBaseline` for you. Include the new `baseline` layer of `@esfront/theme` instead,
and declare the font family yourself, because the layer does not set one:

```scss
@use '@esfront/theme/settings';
@use '@esfront/theme/baseline';
@use '@esfront/theme/components';
@use '@esfront/theme/utilities';

@include settings.include;
@include baseline.include;
@include components.include;
@include utilities.include;

body {
  font-family: 'Nunito Sans', sans-serif;
}
```

### New Components

The components previously used from `@mui/material` have been reimplemented:

- `Backdrop`
- `ClickAwayListener`
- `Collapse`
- `Drawer`
- `Fade`
- `FocusTrap`
- `FormField`
- `Grow`
- `Menu`
- `Modal`
- `Popover`
- `Popper`
- `Portal`
- `Slide`
- `Slider`
- `TextField`
- `Zoom`

The `useMediaQuery` hook and the transition helpers `createTransition`, `duration` and `easing` are provided as well.
Please import all of them from `@esfront/react`. Some breaking changes expected to occur, since the props and the markup
of these components differ from their MUI counterparts.

## 0.14.0 → 0.15.0

### Theme Package

Usage of `@esfront/theme` package is now required. Color and typography tokens are removed from MUI theme.

### Class Names

We migrated all components to scss theme, so their class names are changed, e.g. `.ESAlert-content` now is
`.es-alert__content`.

## 0.11.14 → 0.12.0

### Markup and Style Changes

We changed markup and/or styles of `AutocompleteMenu`, `Checkbox`, `PageHGroupHeading` and `TableCell` components, so
there may be some breaking changes if this components are styled.

### Tooltip Replacement

The `Tooltip` component has been copied and extended for our needs. If you are using this components, please import it
from `@esfront/react` instead of `@mui/material`.

## 0.10.1 → 0.11.0

### Package Name

Package name is changed from `@elonkit/react` to `@esfront/react`.

### CSS Theme Variables

We migrated our components and `createTheme` function to support
[css theme variables](https://mui.com/material-ui/experimental-api/css-theme-variables/overview/).

If your call of `createTheme` looks like this:

```ts
const theme = createTheme(
  {
    palette: {
      ...palettes.common,
      ...palettes.light,
    },
  },
  { ...ruRU, ru }
);
```

Please migrate it to look like this instead:

```ts
const theme = createTheme(
  {
    paletteLight: {
      ...palettes.common,
      ...palettes.light,
    },
  },
  { ...ruRU, ru }
);
```

Then you need to replace all occurrences of `theme.palette` with `theme.vars.palette` throughout your project.

### Components Replacement

Following components from `@mui/material` have been reimplemented or copied and extended for our needs:

- `ButtonBase`
- `Button`
- `ListItem`
- `MenuItem`
- `SwitchBase`
- `Checkbox`
- `Radio`
- `Avatar`
- `Badge`
- `LinearProgress`

If you are using any of this components, please import them from `@esfront/react` instead of `@mui/material`. Some
breaking changes expected to occur.

If you are using our `@esfront/eslint-config` config you'll notice forbidden import errors which will help you to locate
such imports to replace.
