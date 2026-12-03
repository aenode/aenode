import type { NumberField } from './schema.js';

export function isField(): NumberField {
  return {
    type: 'number',
    format: 'positive-integer',
  };
}
