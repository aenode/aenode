import nx from '@nx/eslint-plugin';
import { ConfigArray } from 'typescript-eslint';

/**
 * Common configurations
 */
const config: ConfigArray = [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/generated',
      '**/out-tsc',
      '**/scripts',
      '**/tmp',
      '**/eslint.config.{js,cjs,mjs,ts,cts,mts}',
      '**/vitest.config.{js,cjs,mjs,ts,cts,mts}',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: ['**/*.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredFiles: [
            '{projectRoot}/eslint.config.{js,cjs,mjs,ts,cts,mts}',
            '{projectRoot}/vitest.config.{js,cjs,mjs,ts,cts,mts}',
          ],
        },
      ],
    },
    languageOptions: {
      parser: await import('jsonc-eslint-parser'),
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          depConstraints: [
            {
              sourceTag: 'apps:*',
              onlyDependOnLibsWithTags: ['modules:*'],
            },
            {
              sourceTag: 'modules:*',
              onlyDependOnLibsWithTags: ['libs:*', 'modules:shared'],
            },
            {
              sourceTag: 'libs:*',
              onlyDependOnLibsWithTags: ['libs:shared'],
            },
            {
              sourceTag: 'tools:*',
              onlyDependOnLibsWithTags: ['libs:*'],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.json'],
    languageOptions: {
      parser: await import('jsonc-eslint-parser'),
    },
  },
];

export default config;
