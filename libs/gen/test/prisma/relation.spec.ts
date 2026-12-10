import type { RelationField } from '@aenode/schema';
import { PrismaRelationFieldModelPrinter } from '../../src/prisma/relation.js';

describe('Dto', () => {
  describe('PrismaRelationFieldModelPrinter', () => {
    describe('String', () => {
      it.each`
        field                                                                                                                                                                           | result
        ${{ type: 'relation', name: 'some', modelName: 'some' } as RelationField}                                                                                                       | ${'some Some? @relation(fields: [someId], references: [id])'}
        ${{ type: 'relation', name: 'some', modelName: 'some', required: true } as RelationField}                                                                                       | ${'some Some @relation(fields: [someId], references: [id])'}
        ${{ type: 'relation', name: 'some', modelName: 'some', required: true, unique: true } as RelationField}                                                                         | ${'some Some @relation(fields: [someId], references: [id])'}
        ${{ type: 'relation', name: 'some', modelName: 'some', required: true, unique: true } as RelationField}                                                                         | ${'some Some @relation(fields: [someId], references: [id])'}
        ${{ type: 'relation', name: 'some', modelName: 'some', required: true, fields: ['someUuid'], references: ['uuid'], onDelete: 'Cascade', onUpdate: 'Cascade' } as RelationField} | ${'some Some @relation(fields: [someUuid], references: [uuid], onUpdate: Cascade, onDelete: Cascade)'}
        ${{ type: 'relation', name: 'some', modelName: 'some', isArray: true } as RelationField}                                                                                        | ${'some Some[]'}
        ${{ type: 'relation', name: 'some', modelName: 'some', isArray: true, required: true } as RelationField}                                                                        | ${'some Some[]'}
      `('$field -> $result', ({ field, result }) => {
        expect(new PrismaRelationFieldModelPrinter(field).print()).toEqual(
          result,
        );
      });
    });

    //
  });
});
