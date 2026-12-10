import type { ModelField } from '@aenode/schema';
import { FieldPrinter } from '../../src/dto/field.js';

describe('Dto', () => {
  describe('FieldPrinter', () => {
    describe('String', () => {
      it.each`
        field                                                                                 | result
        ${{ name: 'some-name', type: 'string' } as ModelField}                                | ${'someName?: string;'}
        ${{ name: 'some-name', type: 'string', required: true } as ModelField}                | ${'someName: string;'}
        ${{ name: 'some-name', type: 'string', isArray: true } as ModelField}                 | ${'someName?: string[];'}
        ${{ name: 'some-name', type: 'string', isArray: true, required: true } as ModelField} | ${'someName: string[];'}
      `('$field -> $result', ({ field, result }) => {
        expect(new FieldPrinter(field).print()).toEqual(result);
      });
    });

    describe('Number', () => {
      it.each`
        field                                                                                 | result
        ${{ name: 'some-name', type: 'number' } as ModelField}                                | ${'someName?: number;'}
        ${{ name: 'some-name', type: 'number', required: true } as ModelField}                | ${'someName: number;'}
        ${{ name: 'some-name', type: 'number', isArray: true } as ModelField}                 | ${'someName?: number[];'}
        ${{ name: 'some-name', type: 'number', isArray: true, required: true } as ModelField} | ${'someName: number[];'}
      `('$field -> $result', ({ field, result }) => {
        expect(new FieldPrinter(field).print()).toEqual(result);
      });
    });

    describe('Boolean', () => {
      it.each`
        field                                                                                  | result
        ${{ name: 'some-name', type: 'boolean' } as ModelField}                                | ${'someName?: boolean;'}
        ${{ name: 'some-name', type: 'boolean', required: true } as ModelField}                | ${'someName: boolean;'}
        ${{ name: 'some-name', type: 'boolean', isArray: true } as ModelField}                 | ${'someName?: boolean[];'}
        ${{ name: 'some-name', type: 'boolean', isArray: true, required: true } as ModelField} | ${'someName: boolean[];'}
      `('$field -> $result', ({ field, result }) => {
        expect(new FieldPrinter(field).print()).toEqual(result);
      });
    });

    describe('Date', () => {
      it.each`
        field                                                                               | result
        ${{ name: 'some-name', type: 'date' } as ModelField}                                | ${'someName?: Date;'}
        ${{ name: 'some-name', type: 'date', required: true } as ModelField}                | ${'someName: Date;'}
        ${{ name: 'some-name', type: 'date', isArray: true } as ModelField}                 | ${'someName?: Date[];'}
        ${{ name: 'some-name', type: 'date', isArray: true, required: true } as ModelField} | ${'someName: Date[];'}
      `('$field -> $result', ({ field, result }) => {
        expect(new FieldPrinter(field).print()).toEqual(result);
      });
    });

    describe('Json', () => {
      it.each`
        field                                                                               | result
        ${{ name: 'some-name', type: 'json' } as ModelField}                                | ${'someName?: string;'}
        ${{ name: 'some-name', type: 'json', required: true } as ModelField}                | ${'someName: string;'}
        ${{ name: 'some-name', type: 'json', isArray: true } as ModelField}                 | ${'someName?: string[];'}
        ${{ name: 'some-name', type: 'json', isArray: true, required: true } as ModelField} | ${'someName: string[];'}
      `('$field -> $result', ({ field, result }) => {
        expect(new FieldPrinter(field).print()).toEqual(result);
      });
    });

    describe('Relation', () => {
      it.each`
        field                                                                                                      | result
        ${{ name: 'some-name', type: 'relation', modelName: 'some' } as ModelField}                                | ${'someName?: Some;'}
        ${{ name: 'some-name', type: 'relation', modelName: 'some', required: true } as ModelField}                | ${'someName: Some;'}
        ${{ name: 'some-name', type: 'relation', modelName: 'some', isArray: true } as ModelField}                 | ${'someName?: Some[];'}
        ${{ name: 'some-name', type: 'relation', modelName: 'some', isArray: true, required: true } as ModelField} | ${'someName: Some[];'}
      `('$field -> $result', ({ field }) => {
        expect(() => new FieldPrinter(field).print()).toThrow(
          'Relation field is not allowed here',
        );
      });
    });

    //
  });
});
