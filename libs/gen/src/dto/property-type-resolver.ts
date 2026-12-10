import type { ModelField } from '@aenode/schema';
import type { Printer } from '../interfaces/printer.js';

export abstract class AbstractModelFieldTypeResolver implements Printer {
  constructor(protected readonly field: ModelField) {}

  abstract arrayType(): string;
  abstract itemType(): string;
  abstract print(): string;
}

export class ModelFieldTypeResolver extends AbstractModelFieldTypeResolver {
  arrayType(): string {
    return this.field.isArray ? '[]' : '';
  }

  itemType(): string {
    return this.field.type;
  }

  print(): string {
    return [this.itemType(), this.arrayType()].join('');
  }
}

export class PrismaModelFieldTypeResolver extends ModelFieldTypeResolver {
  override itemType() {
    switch (this.field.type) {
      case 'string': {
        return 'String';
      }
      case 'number': {
        if (this.field.format && /integer/.test(this.field.format)) {
          return 'Int';
        }
        return 'Decimal';
      }
      case 'boolean': {
        return 'Boolean';
      }
      case 'date': {
        return 'DateTime';
      }
      case 'json': {
        return 'Json';
      }
      case 'buffer': {
        return 'Byte';
      }
      case 'relation': {
        return `${this.field.modelName}`;
      }
    }
  }
}

export class PropertyTypeResolver extends ModelFieldTypeResolver {
  override itemType() {
    switch (this.field.type) {
      case 'string':
      case 'number':
      case 'boolean': {
        return this.field.type;
      }
      case 'date': {
        return 'Date';
      }
      case 'json': {
        return 'string';
      }
      case 'buffer': {
        return 'Buffer';
      }
      case 'relation': {
        throw new Error('Relation field is not allowed here');
      }
    }
  }
}
