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
            '@aenode/eslint',
            '@nestjs/core',
            '@nestjs/platform-express',
            '@nestjs/swagger',
            'reflect-metadata',
            'rxjs',
            'vitest',
          ],
        },
      ],
    },
  },
];
