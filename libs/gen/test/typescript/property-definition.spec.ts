import { propertyDefinition } from '../../src/typescript/property-definition.js';

describe('propertyDefinition', () => {
  describe('optional fields', () => {
    describe('scalar fields', () => {
      it.each`
        field                                   | result
        ${{ type: 'string' }}                   | ${'some?: string;'}
        ${{ type: 'number' }}                   | ${'some?: number;'}
        ${{ type: 'boolean' }}                  | ${'some?: boolean;'}
        ${{ type: 'date' }}                     | ${'some?: Date;'}
        ${{ type: 'json' }}                     | ${'some?: string;'}
        ${{ type: 'buffer' }}                   | ${'some?: Buffer;'}
        ${{ type: 'enum', enumName: 'Status' }} | ${'some?: Status;'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(propertyDefinition({ name: 'some', ...field })).toEqual(result);
      });
    });
    describe('array fields', () => {
      it.each`
        field                                 | result
        ${{ type: 'string', isArray: true }}  | ${'some?: string[];'}
        ${{ type: 'number', isArray: true }}  | ${'some?: number[];'}
        ${{ type: 'boolean', isArray: true }} | ${'some?: boolean[];'}
        ${{ type: 'date', isArray: true }}    | ${'some?: Date[];'}
        ${{ type: 'json', isArray: true }}    | ${'some?: string[];'}
        ${{ type: 'buffer', isArray: true }}  | ${'some?: Buffer[];'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(propertyDefinition({ name: 'some', ...field })).toEqual(result);
      });
    });
  });

  describe('required fields', () => {
    describe('scalar fields', () => {
      it.each`
        field                                   | result
        ${{ type: 'string' }}                   | ${'some: string;'}
        ${{ type: 'number' }}                   | ${'some: number;'}
        ${{ type: 'boolean' }}                  | ${'some: boolean;'}
        ${{ type: 'date' }}                     | ${'some: Date;'}
        ${{ type: 'json' }}                     | ${'some: string;'}
        ${{ type: 'buffer' }}                   | ${'some: Buffer;'}
        ${{ type: 'enum', enumName: 'Status' }} | ${'some: Status;'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(
          propertyDefinition({ name: 'some', required: true, ...field }),
        ).toEqual(result);
      });
    });
    describe('array fields', () => {
      it.each`
        field                                 | result
        ${{ type: 'string', isArray: true }}  | ${'some: string[];'}
        ${{ type: 'number', isArray: true }}  | ${'some: number[];'}
        ${{ type: 'boolean', isArray: true }} | ${'some: boolean[];'}
        ${{ type: 'date', isArray: true }}    | ${'some: Date[];'}
        ${{ type: 'json', isArray: true }}    | ${'some: string[];'}
        ${{ type: 'buffer', isArray: true }}  | ${'some: Buffer[];'}
      `('propretyDefinition($field) -> $result', ({ field, result }) => {
        expect(
          propertyDefinition({ name: 'some', required: true, ...field }),
        ).toEqual(result);
      });
    });
  });
});
