import { propertyType } from '../../src/typescript/index.js';

describe('propetyType', () => {
  it.each`
    field                                                  | result
    ${{ type: 'string' }}                                  | ${'string'}
    ${{ type: 'number' }}                                  | ${'number'}
    ${{ type: 'boolean' }}                                 | ${'boolean'}
    ${{ type: 'date' }}                                    | ${'Date'}
    ${{ type: 'json' }}                                    | ${'string'}
    ${{ type: 'buffer' }}                                  | ${'Buffer'}
    ${{ type: 'enum', enumName: 'Status' }}                | ${'Status'}
    ${{ type: 'string', isArray: true }}                   | ${'string[]'}
    ${{ type: 'number', isArray: true }}                   | ${'number[]'}
    ${{ type: 'boolean', isArray: true }}                  | ${'boolean[]'}
    ${{ type: 'date', isArray: true }}                     | ${'Date[]'}
    ${{ type: 'json', isArray: true }}                     | ${'string[]'}
    ${{ type: 'buffer', isArray: true }}                   | ${'Buffer[]'}
    ${{ type: 'enum', enumName: 'Status', isArray: true }} | ${'Status[]'}
  `('propertyType($type,$isArray) -> $result', ({ field, result }) => {
    expect(propertyType({ ...field })).toEqual(result);
  });
});
