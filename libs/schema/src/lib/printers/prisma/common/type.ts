import type {
  NormalizedPropertyOptions,
  NormalizedRelationOptions,
} from '@aenode/schema';

export type ScalarType =
  | 'String'
  | 'Int'
  | 'Decimal'
  | 'Boolean'
  | 'DateTime'
  | 'Byte'
  | 'Json';

export function scalarType(options: NormalizedPropertyOptions): ScalarType {
  switch (options.type) {
    case 'string': {
      return 'String';
    }
    case 'number': {
      if (options.format === 'integer') {
        return 'Int';
      }
      return 'Decimal';
    }
    case 'boolean': {
      return 'Boolean';
    }
    case 'object': {
      return 'Json';
    }
    case 'date': {
      return 'DateTime';
    }
    case 'buffer': {
      return 'Byte';
    }
    case 'json': {
      return 'Json';
    }
  }
}

export function type(
  options: NormalizedPropertyOptions,
): `${ScalarType}${'[]' | ''}` {
  return `${scalarType(options)}${options.isArray ? '[]' : ''}`;
}

export function relationType(options: NormalizedRelationOptions): string {
  return `${options.model}${options.isArray ? '[]' : ''}`;
}
