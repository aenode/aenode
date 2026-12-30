import base from '@aenode/eslint/base';

const config = [
  ...base,
  {
    ignores: ['**/vitest.config.*.timestamp*'],
  },
];

export default config;
