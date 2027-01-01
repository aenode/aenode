import type { Config } from 'typescript-eslint';
import base from './base.js';

/**
 * For nx plugin projects
 */
const config: Config = [
  ...base,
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

export default config;
