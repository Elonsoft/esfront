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

Create a `.prettierrc.js` file with an ESM re-export, as used in this repository:

```js
export { default } from '@esfront/prettier-config';
```

For CommonJS projects that do not set `"type": "module"`, use `require` instead:

```js
module.exports = require('@esfront/prettier-config');
```

Alternatively, reference the config from the `prettier` field in `package.json`:

```json
{
  "prettier": "@esfront/prettier-config"
}
```
