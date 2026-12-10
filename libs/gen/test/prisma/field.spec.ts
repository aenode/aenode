import type { ModelField } from '@aenode/schema';
import { PrismaFieldPrinter } from '../../src/prisma/field.js';

describe('Dto', () => {
  describe('FieldPrinter', () => {
    describe('String', () => {
      it.each`
        field                                                                                                      | result
        ${{ name: 'some-name', type: 'string' } as ModelField}                                                     | ${'someName String? @map(some_name)'}
        ${{ name: 'some-name', type: 'string', required: true } as ModelField}                                     | ${'someName String @map(some_name)'}
        ${{ name: 'some-name', type: 'string', required: true, unique: true } as ModelField}                       | ${'someName String @unique @map(some_name)'}
        ${{ name: 'some-name', type: 'string', required: true, unique: true, defaultValue: 'some' } as ModelField} | ${'someName String @unique @default("some") @map(some_name)'}
        ${{ name: 'some-name', type: 'string', isArray: true } as ModelField}                                      | ${'someName String[] @map(some_name)'}
        ${{ name: 'some-name', type: 'string', isArray: true, required: true } as ModelField}                      | ${'someName String[] @map(some_name)'}
      `('$field -> $result', ({ field, result }) => {
        expect(new PrismaFieldPrinter(field).print()).toEqual(result);
      });
    });

    //
  });
});
