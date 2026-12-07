# @esfront/react

For a full list of components and usage examples check out our
[documentation website](https://elonsoft.github.io/esfront).

## Installation

Install the correct versions of each package, which are listed by the command:

```bash
npm info "@esfront/react@latest" peerDependencies
```

If using npm 5+, use this shortcut:

```bash
npx install-peerdeps --dev @esfront/react
```

Install `@esfront/theme` as well:

```bash
npm install @esfront/theme
```

## Theme

Include the `settings`, `baseline` and `components` layers and `colors` and `shadows` css variables:

```scss
@use '@esfront/theme/settings';
@use '@esfront/theme/baseline';
@use '@esfront/theme/components';

@use '@esfront/theme/presets/colors' as colorsPresets;
@use '@esfront/theme/presets/shadows' as shadowsPresets;

@include settings.include;
@include baseline.include;
@include components.include;

:root {
  @include colorsPresets.common;
  @include colorsPresets.light;
  @include shadowsPresets.light;
}

body {
  font-family: 'Nunito Sans', sans-serif;
}
```

The `baseline` layer does not set a font family or a typography level, hence the `body` rule. See the
[theme documentation](https://github.com/Elonsoft/esfront/blob/master/packages/theme/README.md) for dark mode, the
`utilities` layer, and customization.

## Usage

```tsx
import { Button } from '@esfront/react';

export const ButtonUsage = () => {
  return <Button variant="contained">Hello World</Button>;
};
```

## Localization and Defaults

English is the default locale. Wrap the application in `DefaultPropsProvider` with the locale of your choice to
translate the components and set their default props:

```tsx
import { DefaultPropsProvider, FormatSize, ru } from '@esfront/react';

const Application = () => (
  <DefaultPropsProvider value={ru.components}>
    <FormatSize>1024</FormatSize>
  </DefaultPropsProvider>
);
```

Spread a locale before your own defaults to customize a component globally. Props passed directly to a component take
precedence over the defaults:

```tsx
<DefaultPropsProvider value={{ ...ru.components, ESDrawer: { defaultProps: { anchor: 'right' } } }}>
```

## Upgrading

See the [migration guide](https://github.com/Elonsoft/esfront/blob/master/packages/react/MIGRATION.md) for the breaking
changes between versions and the
[changelog](https://github.com/Elonsoft/esfront/blob/master/packages/react/CHANGELOG.md) for the list of releases.

## Contributing

Read our [contributing guide](/CONTRIBUTING.md) to learn about our development process and how to propose bugfixes and
improvements.

## License

This project is licensed under the terms of the [MIT license](/LICENSE).
