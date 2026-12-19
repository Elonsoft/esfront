# @esfront/cspell-config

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

The shared config imports the bundled Russian (`ru-ru`) dictionary. Configure `cspell.json` to import the shared config
alongside your own project-specific `words` and `ignorePaths`:

```json
{
  "import": ["@esfront/cspell-config"],
  "ignorePaths": ["**/build/**"],
  "words": ["some", "project", "specific", "words"]
}
```
