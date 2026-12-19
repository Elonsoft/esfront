# @esfront/prettier-config

## Installation

Install the correct versions of each package, which are listed by the command:

```
npm info "@esfront/prettier-config@latest" peerDependencies
```

If using npm 5+, use this shortcut:

```
npx install-peerdeps --dev @esfront/prettier-config
```

## Usage

Create a `.prettierrc.mjs` file, or use `.prettierrc.js` in a project with `"type": "module"` set in `package.json`,
with the following contents:

```js
export { default } from '@esfront/prettier-config';
```

For CommonJS use `.prettierrc.cjs` file with the following contents:

```js
module.exports = require('@esfront/prettier-config');
```

Alternatively, reference the config from the `prettier` field in `package.json`:

```json
{
  "prettier": "@esfront/prettier-config"
}
```
