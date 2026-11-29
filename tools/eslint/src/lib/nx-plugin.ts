import common from './rules/common.js';
import dependency from './rules/dependency.js';

export default [
  ...common,
  ...dependency,
  {
    files: ['**/package.json', '**/generators.json'],
    rules: {
      '@nx/nx-plugin-checks': 'error',
    },
    languageOptions: {
      parser: await import('jsonc-eslint-parser'),
    },
  },
];
