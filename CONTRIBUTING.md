# Contributing to @esfront

## Development Guide

### Prerequisites

The Node version is pinned in `.tool-versions`, which both `asdf` and `mise` read:

```
nodejs 26.8.1
```

The floor enforced by `engines` is Node 22 and npm 10. CI installs the pinned version through `actions/setup-node`'s
`node-version-file`, so keeping `.tool-versions` up to date keeps local and CI Node versions in step.

### Development Workflow

After cloning the repo, run `npm ci` to install dependencies from the lock file, then `npm run husky` to install the git
hooks.

Storybook lives in the `packages/react` workspace and needs generated API documentation before its first run:

```bash
npm run start:typedoc --workspace=packages/react
```

That generates the typedoc JSON and then starts Storybook. Once the documentation exists,
`npm run start --workspace=packages/react` is enough for later runs. To preview the theme package instead, run
`npm run start --workspace=packages/theme`.

### Components requirements

Follow this requirements when building new or updating existing components.

- Add new components to `packages/react/src/overrides.ts`.
- Include a storybook demonstration.
- Document props in JSDoc format.
- Include RU and EN localization if the component contains any text.
- Use colors from the theme instead of hard coded colors.
- Use our typography instead of hard coding font properties.
- Component should be accessible i.e. can be used with keyboard only and has `aria-label` on icon buttons.

### Coding style

Please follow the coding style of the project. We use eslint, stylelint and prettier, so if possible, enable linting in
your editor to get real-time feedback.

- `npm run eslint` checks the code style; `npm run eslint:fix` applies the fixable parts.
- `npm run stylelint` checks the stylesheets.
- `npm run prettier:check` checks the code formatting; `npm run prettier:write` reformats the code.
- `npm run cspell` checks spelling.
- `npm run depcruise` checks the dependency rules.

All five run on the pre-commit hook, and again in CI on every push to a pull request.

### Testing

Tests live in `packages/react` and run with Vitest. The suite has two projects:

- `unit` runs hook and logic tests in jsdom using Testing Library.
- `storybook` renders every story in Chromium as a smoke test and runs any `play` functions.

```bash
npm test
npm run test:unit --workspace=packages/react
npm run test:storybook --workspace=packages/react
npm run typecheck
```

`npm run typecheck` checks TypeScript across the package sources, stories and tests.

Tests are not part of the pre-commit hook. CI runs them automatically on every pull request and on pushes to `master`.

## Branching

Each new feature should reside in its own branch. Feature branches use `master` as their parent branch. When a feature
is complete, it gets merged back into `master`.

```bash
git checkout -b feature/branch-name
```

Similar to feature branches but, instead of introducing a new feature, they are used for bugfixes.

```bash
git checkout -b bugfix/branch-name
```

## Commit Message Guidelines

The commit message should be structured as follows:

```
<type>[optional scope]: <description>
```

If a commit introduces a breaking change it should append a `!` after the type/scope:

```
refactor!: drop support for Node 6
```

Another examples of a valid commit message:

```
feat(Paginator): introduce new component
fix(Paginator): fix some bug
docs: update LICENSE date
```

### Type

Must be one of the following, as enforced by `type-enum` in `commitlint.config.cjs`:

- build: Changes that affect the build system or external dependencies
- chore: Changes that fit none of the other types and do not affect the published packages
- ci: Changes to our CI configuration files and scripts
- docs: Documentation only changes
- feat: A new feature
- fix: A bug fix
- perf: A code change that improves performance
- refactor: A code change that neither fixes a bug nor adds a feature
- style: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- test: Adding missing tests or correcting existing tests

### Scope

The scope should be the name of the component affected (as perceived by the person reading the changelog generated from
commit messages).

### Subject

The subject contains a succinct description of the change:

- use the imperative, present tense: "change" not "changed" nor "changes"
- don't capitalize the first letter
- no dot (.) at the end
