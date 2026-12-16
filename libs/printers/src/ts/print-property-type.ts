import type { ModelField } from '@aenode/schema';
import { arrayMarker } from '../common/index.js';

export function printPropertyScalarBoxType(field: Readonly<ModelField>): string {
  const { type } = field;

  switch (type) {
    case 'string':
    case 'number':
    case 'boolean':
      return type[0].toUpperCase() + type.slice(1);
    case 'date':
      return 'Date';
    case 'json':
      return 'String';
    case 'buffer':
      return 'Buffer';
    case 'object':
      return field.objectName;
    case 'enum':
      return field.enumName;
  }
}
export function printPropertyScalarType(field: Readonly<ModelField>): string {
  const { type } = field;

  switch (type) {
    case 'string':
    case 'number':
    case 'boolean':
      return type;
    case 'date':
      return 'Date';
    case 'json':
      return 'string';
    case 'buffer':
      return 'Buffer';

    case 'object':
      return field.objectName;
    case 'enum':
      return field.enumName;
  }
}

export function printPropertyType(field: ModelField): string {
  return `${printPropertyScalarType(field)}${arrayMarker(field.isArray)}`;
}
