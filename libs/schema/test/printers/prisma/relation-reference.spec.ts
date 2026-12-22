import type { NormalizedRelationOptions as O } from '../../../src/index.js';
import { __relationReference } from '../../../src/lib/printers/prisma/index.js';

describe('Prisma relationReference', () => {
  it.each`
    options                                                    | expected
    ${{ type: 'reference', name: 'user', model: 'User' } as O} | ${'user User?'}
    ${{ name: 'user', model: 'User', isArray: true } as O}     | ${'user User[]'}
  `('relationReference($options)->$expected', ({ options, expected }) => {
    expect(__relationReference(options, '')).toEqual(expected);
  });
});
