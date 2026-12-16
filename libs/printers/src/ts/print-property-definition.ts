import type { ModelField } from '@aenode/schema';
import { __printPropertyDefinition } from './print-class.js';
import { printPropertyType } from './print-property-type.js';

export function printPropertyDefinition(field: ModelField) {
  return __printPropertyDefinition(
    field.name,
    printPropertyType(field),
    field.required,
  );
}
