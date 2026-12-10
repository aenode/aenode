import type { RelationField } from '@aenode/schema';
import { PrismaRelationFieldModelPrinter } from '../../src/prisma/relation.js';

describe('Dto', () => {
  describe('PrismaRelationPrinter', () => {
    describe('String', () => {
      it.each`
        field                                                                                  | result
        ${{ name: 'some', modelName: 'some' } as RelationField}                                | ${'some Some?'}
        ${{ name: 'some', modelName: 'some', required: true } as RelationField}                | ${'some Some?'}
        ${{ name: 'some', modelName: 'some', required: true, unique: true } as RelationField}  | ${'some Some?'}
        ${{ name: 'some', modelName: 'some', required: true, unique: true } as RelationField}  | ${'some Some?'}
        ${{ name: 'some', modelName: 'some', isArray: true } as RelationField}                 | ${'some Some[]'}
        ${{ name: 'some', modelName: 'some', isArray: true, required: true } as RelationField} | ${'some Some[]'}
      `('$field -> $result', ({ field, result }) => {
        expect(new PrismaRelationFieldModelPrinter(field).print()).toEqual(result);
      });
    });

    //
  });
});
