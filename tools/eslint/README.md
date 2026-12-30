# @aenode/eslint

[![npm version](https://img.shields.io/npm/v/@aenode/eslint)](https://www.npmjs.com/package/@aenode/eslint)
[![downloads](https://img.shields.io/npm/dm/@aenode/eslint)](https://www.npmjs.com/package/@aenode/eslint)
[![license](https://img.shields.io/npm/l/@aenode/eslint)](./LICENSE)

Predefined ESLint rules for app, library, and plugin projects.

[Documentation](https://aenode.github.io/aenode/tools/eslint)

## Installation

```bash
bun add -d @aenode/eslint eslint typescript
```

```bash
npm install -D @aenode/eslint eslint typescript
```

## Usage

Create `eslint.config.mjs` in your project root:

```js
import app from '@aenode/eslint/app';

export default [...app];
```

## Configurations

| Import                   | Intended for      |
| ------------------------ | ----------------- |
| `@aenode/eslint`         | Main entry point  |
| `@aenode/eslint/base`    | Shared base rules |
| `@aenode/eslint/app`     | Applications      |
| `@aenode/eslint/library` | Libraries         |
| `@aenode/eslint/module`  | Modules           |
| `@aenode/eslint/plugin`  | Plugins           |

## Customizing rules

Add your own entries after the preset. Later entries take precedence.

```js
import library from '@aenode/eslint/library';

export default [
  ...library,
  {
    ignores: ['dist/**', 'coverage/**'],
  },
  {
    files: ['**/*.ts'],
    rules: {
      'no-console': 'warn',
    },
  },
];
```

## Module boundaries in Nx workspaces

| Project tag | Can depend on              |
| ----------- | -------------------------- |
| `apps:*`    | `modules:*`                |
| `modules:*` | `libs:*`, `modules:shared` |
| `libs:*`    | `libs:shared`              |
| `tools:*`   | `libs:*`                   |

## Funding

Support the project through [Cash App](https://cash.app/$puqlib).

## Author

[Aenode](https://aenode.github.io) (aenode+eslint@proton.me)

## License

MIT
