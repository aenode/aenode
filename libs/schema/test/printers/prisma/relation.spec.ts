import { relation } from '../../../src/lib/printers/prisma/index.js';

describe('Prisma Relation', () => {
  it.each`
    options | expected
    ${''}   | ${''}
  `('relation($options)->$expected', ({ options, expected }) => {
    expect(relation(options)).toEqual(expected);
  });
});
