import type { NormalizedPropertyOptions } from '@aenode/schema';
import { property } from '../../../src/lib/printers/prisma/index.js';

describe('Prisma property definition', () => {
  it.each`
    options                                                                                     | expected
    ${{ type: 'string' } as NormalizedPropertyOptions}                                          | ${'someName String?'}
    ${{ type: 'number' } as NormalizedPropertyOptions}                                          | ${'someName Decimal?'}
    ${{ type: 'number', format: 'integer' } as NormalizedPropertyOptions}                       | ${'someName Int?'}
    ${{ type: 'boolean' } as NormalizedPropertyOptions}                                         | ${'someName Boolean?'}
    ${{ type: 'buffer' } as NormalizedPropertyOptions}                                          | ${'someName Byte?'}
    ${{ type: 'json' } as NormalizedPropertyOptions}                                            | ${'someName Json?'}
    ${{ type: 'object', objectName: 'ObjectName' } as NormalizedPropertyOptions}                | ${'someName Json?'}
    ${{ type: 'string', isArray: true } as NormalizedPropertyOptions}                           | ${'someName String[]'}
    ${{ type: 'number', isArray: true } as NormalizedPropertyOptions}                           | ${'someName Decimal[]'}
    ${{ type: 'number', format: 'integer', isArray: true } as NormalizedPropertyOptions}        | ${'someName Int[]'}
    ${{ type: 'boolean', isArray: true } as NormalizedPropertyOptions}                          | ${'someName Boolean[]'}
    ${{ type: 'buffer', isArray: true } as NormalizedPropertyOptions}                           | ${'someName Byte[]'}
    ${{ type: 'json', isArray: true } as NormalizedPropertyOptions}                             | ${'someName Json[]'}
    ${{ type: 'object', isArray: true, objectName: 'ObjectName' } as NormalizedPropertyOptions} | ${'someName Json[]'}
  `('property($options) ->$expected', ({ options, expected }) => {
    expect(
      property({ ...options, name: 'someName', columnName: 'some_name' }, ''),
    ).toEqual(expected);
  });
});
