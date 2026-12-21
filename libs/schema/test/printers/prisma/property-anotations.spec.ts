import type { NormalizedPropertyOptions } from '@aenode/schema';
import { propertyAnotations } from '../../../src/lib/printers/prisma/index.js';

describe('Prisma property anotations', () => {
  it.each`
    options                                                                                                   | expected
    ${{ default: ['some'], type: 'string' } as NormalizedPropertyOptions}                                     | ${'@default("some") @map("some_name")'}
    ${{ default: [100], type: 'number' } as NormalizedPropertyOptions}                                        | ${'@default(100) @map("some_name")'}
    ${{ default: [100], type: 'number', format: 'integer' } as NormalizedPropertyOptions}                     | ${'@default(100) @map("some_name")'}
    ${{ default: [true], type: 'boolean' } as NormalizedPropertyOptions}                                      | ${'@default(true) @map("some_name")'}
    ${{ type: 'string' } as NormalizedPropertyOptions}                                                        | ${'@map("some_name")'}
    ${{ type: 'number' } as NormalizedPropertyOptions}                                                        | ${'@map("some_name")'}
    ${{ type: 'number', format: 'integer' } as NormalizedPropertyOptions}                                     | ${'@map("some_name")'}
    ${{ type: 'boolean' } as NormalizedPropertyOptions}                                                       | ${'@map("some_name")'}
    ${{ type: 'buffer' } as NormalizedPropertyOptions}                                                        | ${'@map("some_name")'}
    ${{ type: 'json' } as NormalizedPropertyOptions}                                                          | ${'@map("some_name")'}
    ${{ type: 'object', objectName: 'ObjectName' } as NormalizedPropertyOptions}                              | ${'@map("some_name")'}
    ${{ type: 'string', isArray: true } as NormalizedPropertyOptions}                                         | ${'@map("some_name")'}
    ${{ type: 'number', isArray: true } as NormalizedPropertyOptions}                                         | ${'@map("some_name")'}
    ${{ type: 'number', format: 'integer', isArray: true } as NormalizedPropertyOptions}                      | ${'@map("some_name")'}
    ${{ type: 'boolean', isArray: true } as NormalizedPropertyOptions}                                        | ${'@map("some_name")'}
    ${{ type: 'buffer', isArray: true } as NormalizedPropertyOptions}                                         | ${'@map("some_name")'}
    ${{ type: 'json', isArray: true } as NormalizedPropertyOptions}                                           | ${'@map("some_name")'}
    ${{ type: 'object', isArray: true, objectName: 'ObjectName' } as NormalizedPropertyOptions}               | ${'@map("some_name")'}
    ${{ type: 'string' } as NormalizedPropertyOptions}                                                        | ${'@map("some_name")'}
    ${{ unique: true, type: 'number' } as NormalizedPropertyOptions}                                          | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'number', format: 'integer' } as NormalizedPropertyOptions}                       | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'boolean' } as NormalizedPropertyOptions}                                         | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'buffer' } as NormalizedPropertyOptions}                                          | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'json' } as NormalizedPropertyOptions}                                            | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'object', objectName: 'ObjectName' } as NormalizedPropertyOptions}                | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'string', isArray: true } as NormalizedPropertyOptions}                           | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'number', isArray: true } as NormalizedPropertyOptions}                           | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'number', format: 'integer', isArray: true } as NormalizedPropertyOptions}        | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'boolean', isArray: true } as NormalizedPropertyOptions}                          | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'buffer', isArray: true } as NormalizedPropertyOptions}                           | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'json', isArray: true } as NormalizedPropertyOptions}                             | ${'@unique @map("some_name")'}
    ${{ unique: true, type: 'object', isArray: true, objectName: 'ObjectName' } as NormalizedPropertyOptions} | ${'@unique @map("some_name")'}
  `('property($options) ->$expected', ({ options, expected }) => {
    expect(
      propertyAnotations({
        ...options,
        name: 'someName',
        columnName: 'some_name',
      }),
    ).toEqual(expected);
  });
});
