# @esfront/cspell-config

The shared config imports the bundled Russian (`ru-ru`) dictionary and includes a list of common `words`.

## Installation

Install the correct versions of each package, which are listed by the command:

```
npm info "@esfront/cspell-config@latest" peerDependencies
```

If using npm 5+, use this shortcut:

```
npx install-peerdeps --dev @esfront/cspell-config
```

## Usage

Create a `cspell.json` file and add your own project-specific `words` and `ignorePaths` alongside the shared config:

```json
{
  "import": ["@esfront/cspell-config"],
  "ignorePaths": ["**/build/**"],
  "words": ["some", "project", "specific", "words"]
}
```
