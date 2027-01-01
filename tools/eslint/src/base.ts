import nx from '@nx/eslint-plugin';
import type { ConfigArray } from 'typescript-eslint';

/**
 * Common configurations
 */
const config: ConfigArray = [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    files: ['**/*.ts', '**/*.js'],
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'inline-type-imports',
        },
      ],
    },
  },
  {
    ignores: [
      '**/dist',
      '**/generated',
      '**/out-tsc',
      '**/scripts',
      '**/tmp',
      '**/prisma.config.ts',
      '**/eslint.config.mjs',
      '**/vitest.config.mts',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: ['**/*.json'],
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredFiles: ['{projectRoot}/eslint.config.mjs', '{projectRoot}/vitest.config.mts'],
        },
      ],
    },
    languageOptions: {
      parser: await import('jsonc-eslint-parser'),
    },
  },
  {
    files: ['**/*.ts'],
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
