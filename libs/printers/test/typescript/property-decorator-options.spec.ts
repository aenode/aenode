import { printPropertyDecoratorOptions } from '../../src/ts/print-property-decorator-options.js';

describe('propertyDecoratorOptions', () => {
  //
  describe('optional fields', () => {
    //
    describe('scalar fields', () => {
      it.each`
        field                                   | result
        ${{ type: 'string' }}                   | ${''}
        ${{ type: 'number' }}                   | ${''}
        ${{ type: 'boolean' }}                  | ${''}
        ${{ type: 'date' }}                     | ${''}
        ${{ type: 'json' }}                     | ${`{ format: 'json' }`}
        ${{ type: 'buffer' }}                   | ${''}
        ${{ type: 'enum', enumName: 'Status' }} | ${'{ enum: Status }'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(printPropertyDecoratorOptions({ name: 'some', ...field })).toEqual(
          result,
        );
      });
    });
    //
    describe('array fields', () => {
      it.each`
        field                                 | result
        ${{ type: 'string', isArray: true }}  | ${`{ type: String }`}
        ${{ type: 'number', isArray: true }}  | ${`{ type: Number }`}
        ${{ type: 'boolean', isArray: true }} | ${`{ type: Boolean }`}
        ${{ type: 'date', isArray: true }}    | ${`{ type: Date }`}
        ${{ type: 'json', isArray: true }}    | ${`{ type: String, format: 'json' }`}
        ${{ type: 'buffer', isArray: true }}  | ${`{ type: Buffer }`}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(printPropertyDecoratorOptions({ name: 'some', ...field })).toEqual(
          result,
        );
      });
    });
  });

  //

  //
  describe('required fields', () => {
    //
    describe('scalar fields', () => {
      it.each`
        field                                   | result
        ${{ type: 'string' }}                   | ${'{ required: true }'}
        ${{ type: 'number' }}                   | ${'{ required: true }'}
        ${{ type: 'boolean' }}                  | ${'{ required: true }'}
        ${{ type: 'date' }}                     | ${'{ required: true }'}
        ${{ type: 'json' }}                     | ${`{ required: true, format: 'json' }`}
        ${{ type: 'buffer' }}                   | ${'{ required: true }'}
        ${{ type: 'enum', enumName: 'Status' }} | ${'{ required: true, enum: Status }'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(
          printPropertyDecoratorOptions({ name: 'some', required: true, ...field }),
        ).toEqual(result);
      });
    });
    //
    describe('array fields', () => {
      it.each`
        field                                 | result
        ${{ type: 'string', isArray: true }}  | ${`{ type: String, required: true }`}
        ${{ type: 'number', isArray: true }}  | ${`{ type: Number, required: true }`}
        ${{ type: 'boolean', isArray: true }} | ${`{ type: Boolean, required: true }`}
        ${{ type: 'date', isArray: true }}    | ${`{ type: Date, required: true }`}
        ${{ type: 'json', isArray: true }}    | ${`{ type: String, required: true, format: 'json' }`}
        ${{ type: 'buffer', isArray: true }}  | ${`{ type: Buffer, required: true }`}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(
          printPropertyDecoratorOptions({ name: 'some', required: true, ...field }),
        ).toEqual(result);
      });
    });
  });
});
