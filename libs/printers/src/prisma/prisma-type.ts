import type { ModelField } from '@aenode/schema';
import { arrayMarker } from '../common/array-marker.js';

export function prismaScalarType(field: ModelField): string {
  switch (field.type) {
    case 'string': {
      return 'String';
    }
    case 'number': {
      return 'Number';
    }
    case 'boolean': {
      return 'Boolean';
    }
    case 'json':
    case 'object': {
      return 'Json';
    }
    case 'date': {
      return 'DateTime';
    }
    case 'buffer': {
      return 'Byte';
    }
    case 'enum': {
      return field.enumName;
    }
    case 'relation': {
      return field.modelName;
    }
  }
}

export function prismaType(field: ModelField) {
  return `${prismaScalarType(field)}${arrayMarker(field.isArray === true)}`;
}
