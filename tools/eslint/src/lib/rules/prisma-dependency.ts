export default [
  {
    files: ['**/*.json'],
    languageOptions: {
      parser: await import('jsonc-eslint-parser'),
    },
    rules: {
      '@nx/dependency-checks': [
        'error',
        {
          ignoredFiles: [
            '{projectRoot}/eslint.config.mjs',
            '{projectRoot}/vitest.config.mts',
            '{projectRoot}/prisma.config.ts',
            '{projectRoot}/test/**/*.ts',
          ],

          ignoredDependencies: [
            '@prisma/client',
            '@aenode/eslint',
            'aenode/prop',
            'class-validator',
            'class-transformer',
            '@nestjs/common',
            '@nestjs/core',
            '@nestjs/swagger',
            'vitest',
          ],
        },
      ],
    },
  },
];
